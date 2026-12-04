import { createHash } from "node:crypto";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { indexSource, treeSource } from "./design-notes.mjs";
import { samePath } from "./runtime.mjs";

const routesPath = "src/flows/routes.tsx";
const productFlow = /^src\/flows\/(?!_)[^/]+\//u;
const featureUi = /^src\/features\/[^/]+\/ui\//u;
const sharedUi = /^src\/shared\/ui\//u;
const mockPath = /^src\/flows\/_mocks(?:\/|$)/u;
const story = /(?:\.stories\.[cm]?[jt]sx?|\.mdx)$/u;
const test = /\.test\.[jt]sx?$/u;
const kebab = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u;
const camel = /^[a-z][A-Za-z0-9]*$/u;
const pascal = /^[A-Z][A-Za-z0-9]*$/u;
const allowedLetter = new Set(["i", "e", "_"]);
const framework = new Set([
  routesPath,
  "src/app/router.tsx",
  "src/main.tsx",
  "src/vite-env.d.ts",
]);

export function localStem(path, spec) {
  if (spec.startsWith("@/")) return posix.normalize("src/" + spec.slice(2));
  if (spec.startsWith("."))
    return posix.normalize(posix.join(posix.dirname(path), spec));
  return null;
}

export function localFile(src, path, spec) {
  const stem = localStem(path, spec);
  if (!stem) return null;
  return (
    ["", ".ts", ".tsx", ".js", ".jsx", "/index.ts", "/index.tsx"]
      .map((ext) => stem + ext)
      .find(src.has) ?? null
  );
}

const hasModifier = (node, kind) =>
  node.modifiers?.some((modifier) => modifier.kind === kind);
function parse(path, text) {
  return ts.createSourceFile(
    path,
    text,
    ts.ScriptTarget.Latest,
    true,
    path.endsWith(".mdx") ? ts.ScriptKind.TSX : undefined,
  );
}

function moduleSpec(node) {
  if (
    (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
    node.moduleSpecifier
  )
    return node.moduleSpecifier;
  if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument))
    return node.argument.literal;
  if (
    ts.isCallExpression(node) &&
    (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
      (ts.isIdentifier(node.expression) && node.expression.text === "require"))
  )
    return node.arguments[0];
  return null;
}

function eachNode(node, visit) {
  visit(node);
  ts.forEachChild(node, (child) => eachNode(child, visit));
}

function isJsx(node) {
  return (
    ts.isJsxElement(node) ||
    ts.isJsxSelfClosingElement(node) ||
    ts.isJsxFragment(node)
  );
}

function containsMarkup(node) {
  let jsx = false;
  eachNode(node, (child) => {
    jsx ||= isJsx(child);
  });
  return jsx;
}

function exportedComponent(sf, name, isScreen, fail) {
  const declarations = [];
  let exportedInline = false;
  let exportedBinding = false;
  for (const statement of sf.statements) {
    if (ts.isImportDeclaration(statement)) continue;
    if (
      ts.isFunctionDeclaration(statement) &&
      statement.name?.text === name &&
      statement.body
    ) {
      declarations.push(statement);
      exportedInline =
        hasModifier(statement, ts.SyntaxKind.ExportKeyword) &&
        Boolean(hasModifier(statement, ts.SyntaxKind.DefaultKeyword)) ===
          isScreen;
    } else if (
      ts.isVariableStatement(statement) &&
      statement.declarationList.declarations.length === 1 &&
      statement.declarationList.declarations[0].name.getText(sf) === name
    ) {
      const initializer = statement.declarationList.declarations[0].initializer;
      if (
        initializer &&
        (ts.isArrowFunction(initializer) ||
          ts.isFunctionExpression(initializer))
      ) {
        declarations.push(initializer);
        exportedInline =
          hasModifier(statement, ts.SyntaxKind.ExportKeyword) && !isScreen;
      } else
        fail(
          "declare the component as a named function or a named function binding",
        );
    } else if (
      isScreen &&
      ts.isExportAssignment(statement) &&
      !statement.isExportEquals &&
      ts.isIdentifier(statement.expression) &&
      statement.expression.text === name &&
      !exportedBinding
    ) {
      exportedBinding = true;
    } else if (
      !isScreen &&
      ts.isExportDeclaration(statement) &&
      !statement.moduleSpecifier &&
      statement.exportClause &&
      ts.isNamedExports(statement.exportClause) &&
      statement.exportClause.elements.length === 1 &&
      statement.exportClause.elements[0].name.text === name &&
      !statement.exportClause.elements[0].propertyName &&
      !exportedBinding
    ) {
      exportedBinding = true;
    } else
      fail(
        "keep one component per file and move types, helpers and other exports to companion files",
      );
  }
  if (
    declarations.length !== 1 ||
    Number(Boolean(exportedInline)) + Number(exportedBinding) !== 1
  ) {
    fail(
      isScreen
        ? "default-export the screen named after its file"
        : "named-export the component named after its file",
    );
  }
  return declarations[0];
}

function checkMarkup(sf, component, path, name, screen, src, fail) {
  if (screen && component.parameters.length) fail("root screens take no props");
  const imports = new Map();
  for (const statement of sf.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteralLike(statement.moduleSpecifier)
    )
      continue;
    const clause = statement.importClause;
    const spec = statement.moduleSpecifier.text;
    if (clause?.name) imports.set(clause.name.text, { spec, name: "default" });
    if (clause?.namedBindings && ts.isNamedImports(clause.namedBindings)) {
      for (const item of clause.namedBindings.elements)
        imports.set(item.name.text, {
          spec,
          name: (item.propertyName ?? item.name).text,
        });
    }
  }
  const requiredHooks =
    screen && productFlow.test(path)
      ? new Set(["use" + name, "use" + name + "Data"])
      : new Set();
  const inMarkup = (node) => {
    for (
      let parent = node.parent;
      parent && parent !== component;
      parent = parent.parent
    )
      if (ts.isJsxExpression(parent)) return true;
    return false;
  };
  eachNode(component, (node) => {
    if (
      ts.isJsxAttribute(node) &&
      /^on[A-Z]/u.test(node.name.getText(sf)) &&
      node.initializer &&
      ts.isJsxExpression(node.initializer)
    ) {
      const handler = node.initializer.expression;
      if (
        handler &&
        !ts.isIdentifier(handler) &&
        !ts.isPropertyAccessExpression(handler)
      ) {
        fail(
          "pass a named handler from the companion hook or a callback prop to " +
            node.name.getText(sf),
        );
      }
    }
    if (ts.isCallExpression(node)) {
      const target = node.expression;
      const imported = ts.isIdentifier(target)
        ? imports.get(target.text)
        : null;
      const from = imported && localFile(src, path, imported.spec);
      const hookName =
        imported &&
        (imported.name === "default"
          ? posix.basename(from ?? "", ".ts")
          : imported.name);
      const companion =
        hookName &&
        (hookName === "use" + name ||
          (screen && hookName === "use" + name + "Data")) &&
        from === posix.join(posix.dirname(path), hookName + ".ts");
      if (companion) requiredHooks.delete(hookName);
      // Array mapping is markup only when the callback produces JSX.
      const markupMap =
        inMarkup(node) &&
        ts.isPropertyAccessExpression(target) &&
        target.name.text === "map" &&
        node.arguments.length === 1 &&
        containsMarkup(node.arguments[0]);
      if (!markupMap && (!companion || sharedUi.test(path)))
        fail("move calls and computed values into the owning hook");
    }
    if (
      (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) &&
      node !== component &&
      (!inMarkup(node) || !containsMarkup(node))
    )
      fail("move local functions into the owning hook");
    if (ts.isFunctionDeclaration(node) && node !== component)
      fail("move local functions into the owning hook");
    if (
      ts.isVariableDeclaration(node) &&
      node.initializer &&
      !ts.isCallExpression(node.initializer) &&
      !ts.isIdentifier(node.initializer) &&
      !ts.isPropertyAccessExpression(node.initializer)
    )
      fail("move local values into the owning hook");
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
      node.operatorToken.kind <= ts.SyntaxKind.LastAssignment
    )
      fail("move assignments into the owning hook");
  });
  if (requiredHooks.size)
    fail("call the colocated screen hooks " + [...requiredHooks].join(" and "));
}

function checkModels(sf, fail) {
  const namespaces = new Set();
  for (const statement of sf.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      statement.moduleSpecifier.text !== "zod"
    )
      continue;
    const bindings = statement.importClause?.namedBindings;
    if (bindings && ts.isNamespaceImport(bindings))
      namespaces.add(bindings.name.text);
    else if (bindings)
      for (const item of bindings.elements) {
        if ((item.propertyName ?? item.name).text === "z")
          namespaces.add(item.name.text);
      }
  }
  for (const statement of sf.statements) {
    if (
      !ts.isVariableStatement(statement) ||
      !hasModifier(statement, ts.SyntaxKind.ExportKeyword)
    )
      continue;
    for (const declaration of statement.declarationList.declarations) {
      if (!ts.isIdentifier(declaration.name) || !declaration.initializer)
        continue;
      const name = declaration.name.text;
      const fromZod = [...namespaces].some((namespace) =>
        declaration.initializer.getText(sf).startsWith(namespace + "."),
      );
      if (!fromZod && !name.endsWith("Schema")) continue;
      const type = name.slice(0, -"Schema".length);
      const inferred = sf.statements.some(
        (node) =>
          ts.isTypeAliasDeclaration(node) &&
          node.name.text === type &&
          [...namespaces].some(
            (namespace) =>
              node.type.getText(sf).replace(/\s/gu, "") ===
              namespace + ".infer<typeof" + name + ">",
          ),
      );
      if (!/^[A-Z][A-Za-z0-9]*Schema$/u.test(name) || !inferred)
        fail(
          "name Zod models <Thing>Schema and derive a matching <Thing> type with z.infer",
        );
    }
  }
}

export function checkProject(src) {
  if (!src.has(routesPath))
    throw Error(
      "Project check requires src/flows/routes.tsx; route tree is missing.",
    );
  const library = JSON.parse(src.read(".foundry/library.json") ?? "{}").library;
  const shipped =
    JSON.parse(src.read(".foundry/fingerprint.json") ?? "{}").files ?? {};
  const files = src.files.filter((path) =>
    /^src\/.+\.(?:[cm]?[jt]sx?|mdx)$/u.test(path),
  );
  const errors = new Set();
  const warnings = [];
  const screens = new Set();
  const routes = parse(routesPath, src.read(routesPath));
  for (const statement of routes.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const file = localFile(src, routesPath, statement.moduleSpecifier.text);
    if (file?.startsWith("src/flows/") && /\.[jt]sx$/u.test(file))
      screens.add(file);
  }
  const storyEdges = new Map();
  const sharedHookUses = new Map();
  for (const path of src.files) {
    if (/^src\/features\/[^/]+\/controllers\//u.test(path))
      errors.add(path + ": controller folders are no longer part of a feature");
  }
  for (const path of files) {
    if (library === "shadcn" && /^src\/(?:components\/ui|hooks)\//u.test(path))
      continue;
    const contents = src.read(path);
    const parts = path.split("/");
    const isStory = story.test(path);
    const shippedExample =
      shipped[path] === createHash("sha256").update(contents).digest("hex");
    const fail = (message) => errors.add(path + ": " + message);
    if (parts[1] === "features" || parts[1] === "flows") {
      const folders = parts.slice(2, parts[1] === "flows" ? -1 : 3);
      if (
        folders.some(
          (folder) =>
            !kebab.test(folder) && !/^_[a-z][a-z0-9-]*$/u.test(folder),
        )
      )
        fail("use kebab-case flow and feature folders");
    }
    const sf = parse(path, contents);
    const exempt = shippedExample || framework.has(path) || isStory;
    const dependencies = new Set();
    eachNode(sf, (node) => {
      if (
        !exempt &&
        ts.isImportDeclaration(node) &&
        ts.isStringLiteralLike(node.moduleSpecifier) &&
        node.moduleSpecifier.text === "@tanstack/react-router" &&
        !node.importClause?.isTypeOnly &&
        node.importClause?.namedBindings &&
        ts.isNamedImports(node.importClause.namedBindings) &&
        node.importClause.namedBindings.elements.some(
          (item) =>
            !item.isTypeOnly &&
            (item.propertyName ?? item.name).text === "useParams",
        ) &&
        !/^src\/flows\/.*\/use[A-Z]\w*Screen(?:Data)?\.ts$/u.test(path)
      ) {
        fail("read route params in a colocated screen hook");
      }
      const specifier = moduleSpec(node);
      if (specifier && ts.isStringLiteralLike(specifier)) {
        const spec = specifier.text;
        const stem = localStem(path, spec);
        const resolved = localFile(src, path, spec);
        if (resolved) dependencies.add(resolved);
        if (stem) {
          const flow = /^src\/flows\/([^/]+)\//u.exec(path)?.[1];
          const targetFlow = /^src\/flows\/([^/]+)(?:\/|$)/u.exec(
            resolved ?? stem,
          )?.[1];
          if (
            flow &&
            targetFlow &&
            flow !== targetFlow &&
            !targetFlow.startsWith("_") &&
            !/^routes(?:\.tsx)?$/u.test(targetFlow)
          )
            fail("No cross-flow imports");
          if (!exempt && !test.test(path)) {
            const sameFolder =
              posix.dirname(resolved ?? stem) === posix.dirname(path);
            if (sameFolder && spec.startsWith("@/"))
              fail("use a relative import within the current folder");
            if (
              !sameFolder &&
              spec.startsWith(".") &&
              !(/^src\/flows\//u.test(path) && flow === targetFlow)
            )
              fail("use the @/ alias outside the current folder");
            const feature = /^src\/features\/([^/]+)(?:\/(.*))?$/u.exec(stem);
            if (
              feature &&
              feature[1] !== (parts[1] === "features" ? parts[2] : null) &&
              feature[2] &&
              !/^index(?:\.ts)?$/u.test(feature[2])
            )
              fail("import a feature through its public index.ts");
            if (
              mockPath.test(stem) &&
              !mockPath.test(path) &&
              !/\/use[A-Z]\w*ScreenData\.ts$/u.test(path)
            )
              fail("only screen data hooks may import product mocks");
          }
        }
      }
      if (
        !exempt &&
        ts.isIdentifier(node) &&
        node.text.length === 1 &&
        !allowedLetter.has(node.text) &&
        node.parent?.name === node &&
        (ts.isVariableDeclaration(node.parent) ||
          ts.isBindingElement(node.parent) ||
          ts.isParameter(node.parent) ||
          ts.isFunctionDeclaration(node.parent) ||
          ts.isTypeParameterDeclaration(node.parent))
      ) {
        fail(
          "one-letter identifier " +
            node.text +
            " is reserved; use a descriptive name",
        );
      }
      if (
        !exempt &&
        /\/use[A-Z]\w*ScreenData\.ts$/u.test(path) &&
        ts.isArrayLiteralExpression(node) &&
        node.elements.some(
          (element) =>
            ts.isObjectLiteralExpression(element) &&
            element.properties.some(
              (property) =>
                ts.isPropertyAssignment(property) &&
                (ts.isStringLiteralLike(property.initializer) ||
                  ts.isNumericLiteral(property.initializer)),
            ),
        )
      ) {
        fail("keep literal sample records in flows/_mocks");
      }
    });
    storyEdges.set(path, dependencies);
    for (const dependency of dependencies) {
      if (
        !dependency.startsWith("src/shared/hooks/") ||
        test.test(path) ||
        isStory
      )
        continue;
      if (!sharedHookUses.has(dependency))
        sharedHookUses.set(dependency, new Set());
      sharedHookUses.get(dependency).add(path);
    }
    if (exempt) continue;
    const lines =
      contents.split(/\r?\n/u).length - Number(contents.endsWith("\n"));
    if (lines > 500) fail("file exceeds 500 lines (" + lines + ")");
    else if (lines > 300)
      warnings.push(path + ": file exceeds 300 lines (" + lines + ")");
    const name = posix.basename(path).replace(/\.[jt]sx?$/u, "");
    if (test.test(path)) {
      if (
        ![".ts", ".tsx", ".js", ".jsx"].some((ext) =>
          src.has(path.replace(/\.test\.[jt]sx?$/u, ext)),
        )
      )
        fail("colocate the test next to the matching source file");
      continue;
    }
    if (/\.[jt]sx$/u.test(path)) {
      if (!pascal.test(name)) fail("component filenames must be PascalCase");
      const screen = screens.has(path);
      if (
        screen &&
        productFlow.test(path) &&
        (!name.endsWith("Screen") || parts.length !== 4)
      )
        fail("put route screens directly in flows/<flow>/<Name>Screen.tsx");
      if (
        screen ||
        featureUi.test(path) ||
        sharedUi.test(path) ||
        containsMarkup(sf)
      ) {
        const component = exportedComponent(sf, name, screen, fail);
        if (component)
          checkMarkup(sf, component, path, name, screen, src, fail);
      }
    } else if (
      !camel.test(name) &&
      !/^[A-Z][A-Za-z0-9]*\.(?:types|styles)$/u.test(name) &&
      !name.endsWith(".d")
    ) {
      fail(
        "use camelCase for TypeScript filenames and <Component>.types.ts or <Component>.styles.ts for companions",
      );
    }
    if (
      /^[A-Z][A-Za-z0-9]*\.(?:types|styles)$/u.test(name) &&
      !src.has(posix.join(posix.dirname(path), name.split(".")[0] + ".tsx"))
    )
      fail("colocate the companion next to its component");
    if (
      parts[1] === "features" &&
      parts.length > 4 &&
      ["api", "models", "store", "ui"].includes(parts[3]) &&
      !src.has(parts.slice(0, 3).join("/") + "/index.ts")
    )
      fail("add features/<feature>/index.ts as its public API");
    if (
      parts[1] === "features" &&
      parts[3] === "api" &&
      /^use/u.test(name) &&
      !/^use[A-Z]\w*(?:Query|Mutation)$/u.test(name)
    )
      fail("name API hooks use<Thing>Query or use<Action><Thing>Mutation");
    if (
      parts[1] === "features" &&
      parts[3] === "store" &&
      /^use/u.test(name) &&
      !/^use[A-Z]\w*Store$/u.test(name)
    )
      fail("name a store hook use<Thing>Store");
    if (parts[1] === "features" && parts[3] === "models" && !test.test(path))
      checkModels(sf, fail);
    if (
      productFlow.test(path) &&
      /\/use[A-Z]\w*Screen(?:Data)?\.ts$/u.test(path) &&
      !src.has(path.replace(/\/use([A-Z]\w*Screen)(?:Data)?\.ts$/u, "/$1.tsx"))
    )
      fail("colocate the hook next to its screen");
  }
  for (const path of files) {
    if (!/^src\/shared\/hooks\/use[A-Z]/u.test(path)) continue;
    if ((sharedHookUses.get(path)?.size ?? 0) < 2)
      errors.add(path + ": shared hooks must be used in two or more places");
  }
  for (const path of files.filter((path) => story.test(path))) {
    const seen = new Set();
    function importsScreen(file) {
      if (screens.has(file)) return true;
      if (seen.has(file)) return false;
      seen.add(file);
      // Flow Map follows the route list to build links to the running app.
      return [...(storyEdges.get(file) ?? [])].some(
        (next) =>
          !(
            path === "src/stories/FlowMap.stories.tsx" && next === routesPath
          ) && importsScreen(next),
      );
    }
    if (importsScreen(path))
      errors.add(
        path + ": root screens are reviewed in the app, not Storybook",
      );
  }
  return { errors: [...errors], warnings };
}

export function reportProject(src) {
  const { errors, warnings } = checkProject(src);
  for (const warning of warnings) console.warn("Warning: " + warning);
  if (errors.length)
    throw Error("Project conventions blocked:\n" + errors.join("\n"));
  console.log("✓ screen, hook, Storybook and project conventions");
}

if (
  process.argv[1] &&
  samePath(process.argv[1], fileURLToPath(import.meta.url))
) {
  try {
    reportProject(
      process.argv.includes("--staged") ? indexSource() : treeSource(),
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
