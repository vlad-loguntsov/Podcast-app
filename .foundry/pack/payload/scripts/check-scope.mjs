import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { posix } from 'node:path';
import { existingReadmeName, isOsJunk, mergeGitignore, mergeReadme, samePath } from './runtime.mjs';

// Developer-owned areas, plus wired screen data hooks below.
export const forbidden = [
  /^src\/features\/.*\/api\//,
  /^src\/features\/.*\/store\//,
  /^src\/features\/.*\/models\//,
  /^src\/app\//,
  /^src\/tests?\//,
  /\.test\.[jt]sx?$/,
];
// Design notes are designer territory wherever they sit (decision K6).
export const designerTerritory = [/^design\//, /\.design\.md$/];
const fingerprintPath = '.foundry/fingerprint.json';
const digest = value => createHash('sha256').update(value).digest('hex');
const dataHook = /^src\/flows\/[^/]+\/(?:[^/]+\/)*use[A-Z]\w*ScreenData\.ts$/u;
const require = createRequire(import.meta.url);

function wiredHooks(cwd, changes, candidate, previous) {
  const hooks = changes.filter(path => dataHook.test(path));
  if (!hooks.length) return [];
  const ts = require('typescript');
  const developerPackages = new Set(['@tanstack/react-query', 'axios', 'zustand', 'zod']);
  const committedWiring = ref => {
    const modules = new Map();
    const memo = new Map();
    function dependencies(paths) {
      const pending = paths.filter(path => !memo.has(path));
      const bytes = gitBlobs(cwd, pending.map(path => `${ref}:${path}`));
      for (const [index, path] of pending.entries()) memo.set(path, bytes[index]);
      return paths.find(path => memo.get(path));
    }
    function edges(path) {
      if (modules.has(path)) return modules.get(path);
      const module = ts.createSourceFile(path, memo.get(path).toString(), ts.ScriptTarget.Latest);
      const edges = [];
      for (const statement of module.statements) {
        if ((!ts.isImportDeclaration(statement) && !ts.isExportDeclaration(statement)) ||
            !statement.moduleSpecifier || !ts.isStringLiteralLike(statement.moduleSpecifier)) continue;
        const spec = statement.moduleSpecifier.text;
        if (ts.isImportDeclaration(statement)) {
          const clause = statement.importClause;
          if (clause?.isTypeOnly) continue;
          const bindings = clause?.namedBindings;
          const names = clause?.name ? ['default'] : [];
          if (bindings && ts.isNamedImports(bindings)) {
            for (const item of bindings.elements) if (!item.isTypeOnly) names.push((item.propertyName ?? item.name).text);
            if (!names.length && bindings.elements.length) continue;
          }
          edges.push({spec, names: names.length && !(bindings && ts.isNamespaceImport(bindings)) ? names : null});
        } else if (!statement.isTypeOnly) {
          const clause = statement.exportClause;
          if (clause && ts.isNamedExports(clause)) {
            for (const item of clause.elements) {
              if (!item.isTypeOnly) edges.push({spec, names:[(item.propertyName ?? item.name).text], exported:item.name.text});
            }
          } else edges.push({spec, names:null, exported:clause?.name?.text ?? '*'});
        }
      }
      modules.set(path, edges);
      return edges;
    }
    function readsDeveloperArea(path, names = null, seen = new Set()) {
      if (forbidden.some(rule => rule.test(path))) return true;
      const key = JSON.stringify([path,names]);
      if (seen.has(key) || !dependencies([path])) return false;
      seen.add(key);
      return edges(path).some(edge => {
        if (edge.exported && edge.exported !== '*' && names && !names.includes(edge.exported)) return false;
        const spec = edge.spec;
        if ([...developerPackages].some(name => spec === name || spec.startsWith(`${name}/`))) return true;
        const stem = spec.startsWith('@/') ? `src/${spec.slice(2)}` : spec.startsWith('.') ? posix.normalize(posix.join(posix.dirname(path), spec)) : null;
        if (!stem) return false;
        if (forbidden.some(rule => rule.test(`${stem}/`))) return true;
        // Extensionless stems can be Git trees. The blob reader takes files.
        const candidates = /\.[cm]?[jt]sx?$/u.test(stem)
          ? [stem]
          : ['.ts', '.tsx', '.js', '.jsx', '/index.ts', '/index.tsx'].map(suffix => stem + suffix);
        const target = dependencies(candidates);
        return target ? readsDeveloperArea(target, edge.exported === '*' ? names : edge.names, seen) : false;
      });
    }
    return path => readsDeveloperArea(path);
  };
  const before = previous ? committedWiring(previous) : () => false;
  const after = committedWiring(candidate);
  return hooks.filter(path => before(path) || after(path));
}
function git(args, cwd, allowFailure = false, input) {
  const r = spawnSync('git', args, {cwd, input, windowsHide:true, shell:false, maxBuffer:64e6});
  if (r.error || r.status !== 0) {
    if (allowFailure && !r.error) return null;
    throw Error(`Scope git ${JSON.stringify(args)} failed: ${r.stderr?.toString() ?? r.error}\nFetch full Git history and the default branch, then retry; ask the project maintainer if the revision is unavailable.`);
  }
  return r.stdout;
}
// Windows process startup is expensive. Read the same Git blobs in one process,
// preserving binary bytes, missing/deleted paths, index-vs-HEAD and NUL paths.
export function gitBlobs(cwd, specs) {
  if(!specs.length)return [];
  // The batch protocol uses LF. Resolve the uncommon path containing a line
  // break to its object ID first so it cannot split or alter a batch request.
  const requests=specs.map(spec=>/[\r\n]/u.test(spec)
    ? git(['rev-parse','--verify','--quiet',spec],cwd,true)?.toString().trim()??null
    : spec);
  const lines=requests.filter(spec=>spec!==null);
  if(!lines.length)return requests;
  const bytes=git(['cat-file','--batch'],cwd,false,Buffer.from(lines.join('\n')+'\n'));
  let offset=0;
  const blobs=requests.map((request,index)=>{
    if(request===null)return null;
    const end=bytes.indexOf(10,offset);
    if(end<0)throw Error('Incomplete Git batch header');
    const header=bytes.subarray(offset,end).toString();offset=end+1;
    if(header===`${request} missing`)return null;
    const match=/^[a-f0-9]+ blob (\d+)$/u.exec(header);
    if(!match)throw Error(`Unexpected Git batch header for ${JSON.stringify(specs[index])}`);
    const size=Number(match[1]);
    if(offset+size>=bytes.length || bytes[offset+size]!==10)throw Error('Incomplete Git batch blob');
    const blob=bytes.subarray(offset,offset+size);offset+=size+1;return blob;
  });
  if(offset!==bytes.length)throw Error('Unexpected trailing Git batch output');
  return blobs;
}
export function resolveCiBase(cwd=process.cwd(), env=process.env) {
  const mr=env.CI_MERGE_REQUEST_DIFF_BASE_SHA;
  const before=env.CI_COMMIT_BEFORE_SHA;
  if(git(['rev-parse','--is-shallow-repository'],cwd).toString().trim()==='true')throw Error('Scope check requires full history. Set GIT_DEPTH: "0", fetch the default branch and retry.');
  if(env.CI_PIPELINE_SOURCE==='merge_request_event'&&(!mr||/^0+$/u.test(mr)))throw Error('Merge-request scope needs CI_MERGE_REQUEST_DIFF_BASE_SHA. Ask the project maintainer to restore the GitLab MR diff base and fetch full history.');
  if(mr && !/^0+$/u.test(mr))return git(['merge-base',mr,'HEAD'],cwd).toString().trim();
  if(before && !/^0+$/u.test(before))return git(['merge-base',before,'HEAD'],cwd).toString().trim();
  if(!before)throw Error('Scope check needs a CI diff base. Fetch full Git history and supply GitLab pipeline variables.');
  const history=git(['rev-list','--count','HEAD'],cwd).toString().trim();
  if(history==='1')return null;
  const name=env.CI_DEFAULT_BRANCH;
  if(!name)throw Error('Scope check needs CI_DEFAULT_BRANCH and full history for a new branch. Ask a project maintainer to restore GitLab pipeline variables.');
  for(const ref of [`refs/remotes/origin/${name}`,`refs/heads/${name}`]) {
    if(git(['rev-parse','--verify',ref],cwd,true)) {
      const base=git(['merge-base',ref,'HEAD'],cwd).toString().trim();
      // First default-branch push may already point at HEAD in the checkout.
      return base===git(['rev-parse','HEAD'],cwd).toString().trim()
        ? git(['rev-parse','HEAD^'],cwd).toString().trim() : base;
    }
  }
  throw Error(`Scope check cannot resolve default branch ${name}. Fetch origin/${name} with full history and retry.`);
}
function setupFingerprint(cwd,base) {
  // Bootstrap has no earlier fingerprint. Decision B: verify shipped bytes;
  // this is a seatbelt, not an external signature or protected pipeline anchor.
  const prefix='.foundry/pack/';
  const bytes=git(['show',`HEAD:${prefix}pack.json`],cwd,true);
  if(!bytes)throw Error('Setup fingerprint missing. Run the shipped init.mjs and commit its complete output.');
  const pack=JSON.parse(bytes), {artifactHash,...identity}=pack;
  if(digest(JSON.stringify(identity,null,2)+'\n')!==artifactHash)throw Error('Setup pack identity changed. Restore the complete shipped pack and rerun init.');
  const present=new Set(git(['ls-tree','-r','--name-only','-z','HEAD'],cwd).toString().split('\0').filter(Boolean));
  const readmeName=existingReadmeName([...present])??'README.md';
  const expected={};
  for(const [p,h]of Object.entries(pack.files)) {
    expected[prefix+p]=h;
    if(p.startsWith('payload/'))expected[p==='payload/README.md'?readmeName:p.slice(8)]=h;
  }
  expected[prefix+'pack.json']=digest(bytes);
  expected['SETUP.md']=pack.files['SETUP.md'];
  for(const [p,h]of Object.entries(pack.scaffold))if(p.startsWith('public/'))expected[p]=h;
  const priorReadme=base?git(['show',`${base}:${readmeName}`],cwd,true):null;
  const shippedReadme=pack.files['payload/README.md']?git(['show',`HEAD:${prefix}payload/README.md`],cwd):null;
  if(priorReadme&&shippedReadme)expected[readmeName]=digest(mergeReadme(priorReadme,shippedReadme));
  const priorIgnore=base?git(['show',`${base}:.gitignore`],cwd,true):null;
  const shippedIgnore=pack.files['payload/.gitignore']?git(['show',`HEAD:${prefix}payload/.gitignore`],cwd):null;
  if(priorIgnore&&shippedIgnore)expected['.gitignore']=digest(mergeGitignore(priorIgnore,shippedIgnore));
  const files=base?git(['diff','--name-only','--no-renames','-z',`${base}...HEAD`],cwd).toString().split('\0').filter(Boolean)
    :[...present];
  const blobs=gitBlobs(cwd,files.map(p=>`HEAD:${p}`));
  const bad=files.filter((p,i)=>{
    const actual=blobs[i];
    if(!actual&&base&&isOsJunk(p.split('/').at(-1)))return false;
    if(actual&&expected[p]===digest(actual))return false;
    // A pre-existing untracked README or ignore file has no base blob. Check
    // all the generated content while allowing the user's preserved content.
    if(actual&&p===readmeName&&!priorReadme&&shippedReadme) {
      if(pack.files['payload/README.md']===digest(shippedReadme)&&actual.equals(mergeReadme(actual,shippedReadme)))return false;
    }
    if(actual&&p==='.gitignore'&&!priorIgnore&&shippedIgnore) {
      if(pack.files['payload/.gitignore']===digest(shippedIgnore)&&actual.equals(mergeGitignore(actual,shippedIgnore)))return false;
    }
    return true;
  });
  // Required output must be complete, including all provenance and guards.
  for(const p of Object.keys(expected))if(!present.has(p))bad.push(p);
  if(bad.length)throw Error(`Setup fingerprint blocked: files differ from shipped bytes: ${[...new Set(bad)].join(', ')}. Restore the shipped setup output; ask a developer to review later edits separately.`);
  console.log('Verified complete setup fingerprint.');
  return {role:'designer',files,bootstrap:true};
}
export function checkScope({cwd = process.cwd(), base, ci = Boolean(process.env.CI), env=process.env, checkDataHooks=true} = {}) {
  if(ci && base===undefined)base=resolveCiBase(cwd,env);
  const rawRole = git(['config','--local','--get','foundry.role'],cwd,true)?.toString().trim();
  const developers=(env.FOUNDRY_DEVELOPERS??'').split(',').map(s=>s.trim()).filter(Boolean);
  if(ci && !developers.length)console.log('Designer scope: ask a GitLab project maintainer to add FOUNDRY_DEVELOPERS (comma-separated GitLab usernames) in Settings > CI/CD > Variables, including your GITLAB_USER_LOGIN for developer work.');
  const role = ci ? (env.GITLAB_USER_LOGIN && developers.includes(env.GITLAB_USER_LOGIN)?'developer':'designer') : (rawRole || 'designer');
  if (!['designer','developer'].includes(role)) throw Error(`Invalid local role: ${role}`);
  const head = git(['rev-parse','--verify','HEAD'],cwd,true)?.toString().trim();
  if (ci && base) git(['rev-parse','--verify',`${base}^{commit}`],cwd);
  if(ci && !base)return setupFingerprint(cwd,null);
  // Locally trust HEAD; during first init trust a blob anchored by init in local Git config.
  // In CI only the merge base can approve shipped bytes, never the candidate diff.
  let trusted = head ? git(['show',`${base ?? 'HEAD'}:${fingerprintPath}`],cwd,true) : null;
  if (!trusted && !ci) {
    const anchor = git(['config','--local','--get','foundry.fingerprint'],cwd,true)?.toString().trim();
    if (!anchor || !/^[a-f0-9]{40,64}$/u.test(anchor)) throw Error('Missing trusted shipped fingerprint. Run init.mjs.');
    trusted = git(['cat-file','blob',anchor],cwd);
  }
  if (!trusted) return setupFingerprint(cwd,base);
  const fingerprint = JSON.parse(trusted);
  const args = base ? ['diff','--name-only','--no-renames','-z',`${base}...HEAD`] :
    head ? ['diff','--cached','--name-only','--no-renames','-z','HEAD'] : ['diff','--cached','--name-only','--no-renames','-z'];
  const files = git(args,cwd).toString().split('\0').filter(Boolean);
  const bad = [];
  const blobs=gitBlobs(cwd,files.map(path=>`${base ? 'HEAD' : ''}:${path}`));
  for (const [i,path] of files.entries()) {
    const bytes = blobs[i];
    const same = bytes && fingerprint.files[path] === digest(bytes);
    // Protect the trust surface as part of the approved roles/fingerprint model.
    const protectedFile = path === fingerprintPath || fingerprint.protectedFiles.includes(path);
    if (protectedFile && path === fingerprintPath) {
      if (!bytes || !bytes.equals(trusted)) bad.push(path);
    } else if (protectedFile && !same) bad.push(path);
    else if (role === 'designer' && forbidden.some(re => re.test(path)) && !designerTerritory.some(re => re.test(path)) && !same) bad.push(path);
  }
  if (role === 'designer' && checkDataHooks) bad.push(...wiredHooks(cwd, files, base ? 'HEAD' : '', base ?? head));
  if (bad.length) throw Error(`Designer scope blocked (developer work or changed guard payload):\n${bad.join('\n')}\nAsk a developer to make integration changes; for an authorized GitLab developer, ask a project maintainer to add their username to FOUNDRY_DEVELOPERS. Restore changed guard files from the shipped pack.`);
  return {role, files};
}
if (process.argv[1] && samePath(process.argv[1], fileURLToPath(import.meta.url))) {
  try {
    checkScope();
    console.log('Scope check passed; role stays in local Git config.');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
