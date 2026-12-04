// scripts/check-custom.mjs
//
// Custom component protocol (AGENTS.md §2a, brief §3.13). Designers build from
// the library; custom UI is the rare, approved, visible exception.
//
// The rule, checked statically per file:
//   A .tsx file in a designer UI folder (src/shared/ui, src/features/*/ui,
//   src/flows) that contains JSX is a CUSTOM component when it references no
//   library component: no value imported from a library package listed in
//   .foundry/library.json (icon packages are deliberately not listed), and none from a project module that itself counts
//   as library (a pack library module, a file that uses the library, or an
//   approved custom component). A custom component must start with:
//
//     /**
//      * @custom <one-line reason: why no library component fits>
//      * @approved <designer who approved it> <YYYY-MM-DD>
//      */
//
//   and needs a Project story whose title ends in " (custom)".
//
// Limits (agent review covers the rest): one library reference anywhere in a
// file makes the whole file a library composition, however much raw markup
// surrounds it; components built in .ts files without JSX, or rendered through dynamic values, are not
// seen. Imports that do not resolve to a project file are treated as
// non-library unless their package is listed.

import ts from "typescript";
import { exportedFiles } from "./routes-ast.mjs";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, resolve, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { samePath } from "./runtime.mjs";
import { gitBlobs } from "./check-scope.mjs";

const SHARED_UI = /^src\/(?:shared\/ui|features\/[^/]+\/ui)\//u;
const UI = [SHARED_UI, /^src\/flows\//u];
const EXEMPT = [/\.stories\.tsx$/u, /\.test\.tsx$/u, /^src\/flows\/routes\.tsx$/u];
const PROJECT_STORIES = "src/stories/project/";
export const PROJECT_GROUP = "Project/";
const CUSTOM_SUFFIX = " (custom)";

const portable = (cwd, file) => relative(cwd, file).split(sep).join("/");
const parse = (file, text) => ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);

/** Parse the header marker; null when absent, { error } when malformed. */
export function readMarker(text, marker = "@custom") {
  const header = text.slice(0, ts.getLeadingCommentRanges(text, 0)?.at(-1)?.end ?? 0);
  const line = new RegExp("^[\\s/*]*" + marker + "\\b", "mu");
  if (!line.test(header)) return line.test(text) ? { error: marker + " must be in the file's leading comment" } : null;
  const reason = header.match(new RegExp("^[\\s/*]*" + marker + "[ \\t]+(.+?)[ \\t]*$", "mu"))?.[1];
  const approved = header.match(/^[\s/*]*@approved[ \t]+(.+?)[ \t]+(\d{4}-\d{2}-\d{2})[ \t]*$/mu);
  if (!reason || reason.length < 10) return { error: marker + " needs a one-line reason (at least 10 characters)" };
  if (!approved || approved[1].length < 2 || Number.isNaN(Date.parse(approved[2])))
    return { error: "@approved needs the approving designer's name and the date (YYYY-MM-DD)" };
  return { reason, approvedBy: approved[1], date: approved[2] };
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) walk(path, out);
    else if (/\.tsx?$/u.test(entry.name)) out.push(path);
  }
  return out;
}

function resolveLocal(cwd, from, spec, has) {
  let base;
  if (spec.startsWith("@/")) base = resolve(cwd, "src", spec.slice(2));
  else if (spec.startsWith(".")) base = resolve(dirname(from), spec);
  else return null;
  return ["", ".tsx", ".ts", "/index.tsx", "/index.ts"].map((ext) => base + ext).find(has) ?? null;
}

function projectTitle(sf) {
  let meta = sf.statements.find((st) => ts.isExportAssignment(st) && !st.isExportEquals)?.expression;
  const unwrap = (node) => {
    while (node && (ts.isSatisfiesExpression(node) || ts.isAsExpression(node) || ts.isParenthesizedExpression(node))) node = node.expression;
    return node;
  };
  meta = unwrap(meta);
  if (meta && ts.isIdentifier(meta)) {
    const name = meta.text;
    meta = unwrap(sf.statements.filter(ts.isVariableStatement).flatMap((st) => [...st.declarationList.declarations])
      .find((d) => ts.isIdentifier(d.name) && d.name.text === name)?.initializer);
  }
  if (!meta || !ts.isObjectLiteralExpression(meta)) return "";
  const title = meta.properties.find((p) => ts.isPropertyAssignment(p) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && p.name.text === "title")?.initializer;
  return title && ts.isStringLiteralLike(title) ? title.text : "";
}

export function customComponents(cwd = process.cwd(), src) {
  const read = (file) => src ? src.read(portable(cwd, file)) : readFileSync(file, "utf8");
  const has = (file) => src ? src.has(portable(cwd, file)) : existsSync(file) && statSync(file).isFile();
  const paths = (dir) => src ? src.files.filter((p) => p.startsWith(dir + "/")).map((p) => resolve(cwd, p)) : walk(resolve(cwd, dir));
  const { custom } = JSON.parse(read(resolve(cwd, ".foundry/library.json")));
  if (!custom?.packages?.length && !custom?.modules?.length) throw Error("Custom component check requires library sources in .foundry/library.json");
  const isPackage = (spec) => custom.packages.some((p) => spec === p || spec.startsWith(p + "/"));
  const isLibraryModule = (path) => custom.modules.some((m) => (m.endsWith("/") ? path.startsWith(m) : path === m));
  const cache = new Map();
  const info = (file) => {
    if (cache.has(file)) return cache.get(file);
    const text = read(file), sf = parse(file, text), path = portable(cwd, file);
    const entry = { file, path, sf, marker: readMarker(text), jsx: false, sources: [], referenced: new Set() };
    cache.set(file, entry);
    const bindings = new Map();
    for (const st of sf.statements) {
      if ((ts.isImportDeclaration(st) || ts.isExportDeclaration(st)) && st.moduleSpecifier && ts.isStringLiteral(st.moduleSpecifier)) {
        const spec = st.moduleSpecifier.text;
        if (ts.isExportDeclaration(st)) { if (!st.isTypeOnly) entry.sources.push({ spec, reexport: true }); continue; }
        const clause = st.importClause;
        if (!clause || clause.isTypeOnly) continue;
        const names = [];
        if (clause.name) names.push(clause.name.text);
        if (clause.namedBindings && ts.isNamespaceImport(clause.namedBindings)) names.push(clause.namedBindings.name.text);
        else if (clause.namedBindings) for (const el of clause.namedBindings.elements) if (!el.isTypeOnly) names.push(el.name.text);
        for (const name of names) bindings.set(name, spec);
      }
    }
    const visit = (node) => {
      if (ts.isImportDeclaration(node)) return;
      if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) || ts.isJsxFragment(node)) entry.jsx = true;
      if (ts.isIdentifier(node) && bindings.has(node.text)) entry.referenced.add(bindings.get(node.text));
      ts.forEachChild(node, visit);
    };
    visit(sf);
    for (const spec of entry.referenced) entry.sources.push({ spec });
    return entry;
  };
  // A module counts as library when the pack lists it, it carries a valid
  // marker, or it references/re-exports a library package or library module.
  const library = (file, seen = new Set()) => {
    const entry = info(file);
    if (isLibraryModule(entry.path) || (entry.marker && !entry.marker.error)) return true;
    if (seen.has(file)) return false;
    seen.add(file);
    return entry.sources.some(({ spec }) => {
      if (isPackage(spec)) return true;
      const local = resolveLocal(cwd, file, spec, has);
      return local ? library(local, seen) : false;
    });
  };
  const errors = [], found = [], storyComponents = [];
  for (const file of paths("src")) {
    const path = portable(cwd, file);
    if (!UI.some((re) => re.test(path)) || EXEMPT.some((re) => re.test(path)) || isLibraryModule(path) || !path.endsWith(".tsx")) continue;
    const entry = info(file);
    if (entry.marker?.error) { errors.push(`${path}: malformed custom marker — ${entry.marker.error}`); continue; }
    if (entry.marker) {
      const component = { path, file, ...entry.marker };
      found.push(component);
      storyComponents.push(component);
    } else if (entry.jsx && !library(file))
      errors.push(`${path}: custom component without an @custom marker. It renders UI but uses no library component. Compose it from the library catalog; if nothing fits, ask the designer (what is needed, why no library component fits, the closest standard alternative) and, once they approve, add the @custom/@approved header.`);
    else if (entry.jsx && SHARED_UI.test(path)) storyComponents.push({ path, file });
  }
  const stories = paths("src/stories/project").filter((file) => file.endsWith(".stories.tsx")).map((file) => {
    const sf = parse(file, read(file));
    const resolveFrom = (from, spec) => resolveLocal(cwd, from, spec, has);
    const imports = sf.statements.filter(st => ts.isImportDeclaration(st) && st.importClause && !st.importClause.isTypeOnly)
      .flatMap(st => {
        const source = resolveFrom(file, st.moduleSpecifier.text);
        if (!source) return [];
        const clause = st.importClause;
        const names = clause.name ? ["default"] : [];
        if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
          for (const item of clause.namedBindings.elements) if (!item.isTypeOnly) names.push((item.propertyName ?? item.name).text);
        }
        return [source, ...names.flatMap(name => exportedFiles(source, name, path => info(path).sf, resolveFrom))];
      });
    return { path: portable(cwd, file), title: projectTitle(sf), imports };
  });
  for (const component of storyComponents) {
    component.stories = stories.filter((story) => validStoryTitle(story.title, component) && story.imports.includes(component.file)).map((s) => s.path);
    if (!component.stories.length) {
      const kind = component.reason ? "custom component" : "shared project component";
      const label = component.reason ? ' with one space before "(custom)" at the end of the title' : "";
      errors.push(component.path + ": " + kind + ' needs a story in the "Project" Storybook group. Add a story in ' + PROJECT_STORIES + label + " that imports it.");
    }
  }
  return { errors, components: found, storyComponents };
}

const validStoryTitle = (title, component) => {
  if (!title.startsWith(PROJECT_GROUP)) return false;
  const name = title.slice(PROJECT_GROUP.length);
  return component.reason ? /^\S(?:.*\S)? \(custom\)$/u.test(name) : name.trim().length > 0 && !name.endsWith(CUSTOM_SUFFIX);
};

/** Custom components whose marker is absent from `base` (default: HEAD). */
export function newSince(cwd, components, base) {
  if (!components.length) return [];
  let blobs;
  try { blobs = gitBlobs(cwd, components.map((c) => `${base ?? "HEAD"}:${c.path}`)); }
  catch (error) { if (base) throw error; return components; } // no commit yet: all new
  return components.filter((c, i) => !blobs[i] || !readMarker(blobs[i].toString("utf8")));
}

/** Built Storybook index: each project story file renders in its group. */
export function assertCustomStories(index, components) {
  for (const component of components) for (const story of component.stories) {
    const entries = Object.values(index.entries).filter((e) => e.type === "story" && e.importPath.replace(/^\.\//u, "") === story);
    if (!entries.length || !entries.every((e) => validStoryTitle(e.title, component)))
      throw Error('Built Storybook has no "Project/" story for ' + component.path + " (" + story + ")");
  }
}

export function report(cwd = process.cwd(), base, src) {
  const result = customComponents(cwd, src);
  const fresh = new Set(newSince(cwd, result.components, base).map((c) => c.path));
  if (result.components.length) {
    console.log(`Custom components (${result.components.length}; + = new since ${base ?? "HEAD"}):`);
    for (const c of result.components) console.log(`  ${fresh.has(c.path) ? "+" : " "} ${c.path} — ${c.reason} (approved by ${c.approvedBy}, ${c.date})`);
  } else console.log("Custom components: none — every UI component composes the library.");
  if (result.errors.length) throw Error("\n✖ custom component check failed:\n   " + result.errors.join("\n   ") + "\n");
  return { ...result, fresh: [...fresh] };
}

const UI_TEXT = /^src\/(?:flows\/|features\/[^/]+\/ui\/|shared\/|stories\/)/u;
const SHIPPED_EXAMPLES = /^src\/(?:flows\/_(?:ready|devbar)\/|stories\/(?:components\/|(?:FlowMap|ThemeShowcase)\.stories\.tsx$))/u;
const TYPE_PROPERTIES = new Set(["fontSize", "fontWeight", "lineHeight", "letterSpacing", "font-size", "font-weight", "line-height", "letter-spacing"]);
const MANTINE_PROPS = new Set(["fz", "fw", "lh", "lts"]);
const TAILWIND_TYPE = /(?:^|[\s:])!?((?:leading|tracking|font)-\[[^\]]+\]|text-\[(?:length:|(?:-?\d*\.?\d+(?:px|rem|em|pt|%|vw|vh))|(?:calc|min|max|clamp)\()[^\]]*\]|\[(?:font-size|font-weight|line-height|letter-spacing):[^\]]+\])/u;
const DASH = /—|&mdash;|&#0*8212;|&#x0*2014;/iu;
const EXCEPTION = "@text-style-exception";

export function reportUiText(src) {
  const errors = [], exceptions = [];
  const library = JSON.parse(src.read(".foundry/library.json"));
  const shipped = JSON.parse(src.read(".foundry/fingerprint.json") ?? "{}").files ?? {};
  const matchesShippedLibrary = (path) => library.custom.modules.some((module) => module.endsWith("/") ? path.startsWith(module) : path === module);
  for (const path of src.files) {
    if (!UI_TEXT.test(path) || !/\.(?:tsx?|jsx?|json)$/u.test(path) || /\.test\.[jt]sx?$/u.test(path) || matchesShippedLibrary(path)) continue;
    const source = src.read(path);
    if (SHIPPED_EXAMPLES.test(path) && shipped[path] === createHash("sha256").update(source).digest("hex")) continue;
    const sf = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
    const exception = readMarker(source, EXCEPTION);
    const styles = [];
    const location = (node) => path + ":" + (sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1);
    const visit = (node) => {
      if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node) || ts.isTypeNode(node)) return;
      if ((ts.isStringLiteralLike(node) || ts.isJsxText(node) || ts.isTemplateLiteralToken(node)) && DASH.test(node.text)) {
        errors.push(location(node) + ": UI text contains an em dash (U+2014). Use a comma, a colon or a new sentence.");
      }
      const isAssignment = ts.isPropertyAssignment(node) || ts.isShorthandPropertyAssignment(node) || ts.isJsxAttribute(node);
      const name = isAssignment && ts.isComputedPropertyName(node.name) ? node.name.expression : node.name;
      const key = isAssignment && (ts.isIdentifier(name) || ts.isStringLiteralLike(name)) ? name.text : null;
      if (key && (TYPE_PROPERTIES.has(key) || (ts.isJsxAttribute(node) && library.library === "mantine" && MANTINE_PROPS.has(key)))) {
        styles.push([node, key]);
      }
      if (library.library === "shadcn" && ts.isStringLiteralLike(node)) {
        const utility = TAILWIND_TYPE.exec(node.text)?.[1];
        if (utility) styles.push([node, utility]);
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
    if (exception?.error) errors.push(path + ": " + exception.error);
    if (exception && !exception.error && styles.length) exceptions.push({ path, ...exception });
    else for (const [node, key] of styles) {
      errors.push(location(node) + ": " + key + " sets a text style by hand. Use a library or theme style, or ask the designer to approve an exception.");
    }
  }
  for (const { path, reason, approvedBy, date } of exceptions) console.log("Approved text style exception: " + path + ". " + reason + " (approved by " + approvedBy + ", " + date + ")");
  if (errors.length) throw Error("UI text and text style checks failed:\n   " + errors.join("\n   "));
  return exceptions;
}

if (process.argv[1] && samePath(process.argv[1], fileURLToPath(import.meta.url))) {
  try {
    const at = process.argv.indexOf("--base");
    report(process.cwd(), at > 0 ? process.argv[at + 1] : undefined);
    console.log("Passed custom component check.");
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
