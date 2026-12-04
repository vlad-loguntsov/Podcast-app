import { posix } from "node:path";
import ts from "typescript";
import { indexSource, noteRoutes, treeSource } from "./design-notes.mjs";

function usesRouterParams(text, path) {
  const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
  const names = new Set();
  const namespaces = new Set();
  for (const statement of source.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      statement.moduleSpecifier.text !== "@tanstack/react-router"
    )
      continue;
    const binding = statement.importClause;
    if (!binding || binding.isTypeOnly || !binding.namedBindings) continue;
    if (ts.isNamespaceImport(binding.namedBindings))
      namespaces.add(binding.namedBindings.name.text);
    else
      for (const item of binding.namedBindings.elements) {
        if (
          !item.isTypeOnly &&
          (item.propertyName ?? item.name).text === "useParams"
        )
          names.add(item.name.text);
      }
  }
  function visit(node) {
    if (ts.isCallExpression(node)) {
      const target = node.expression;
      if (ts.isIdentifier(target) && names.has(target.text)) return true;
      if (
        ts.isPropertyAccessExpression(target) &&
        target.name.text === "useParams" &&
        ts.isIdentifier(target.expression) &&
        namespaces.has(target.expression.text)
      )
        return true;
    }
    return ts.forEachChild(node, visit);
  }
  return Boolean(visit(source));
}

try {
  const src = process.argv.includes("--staged") ? indexSource() : treeSource();
  if (!src.has("src/flows/routes.tsx"))
    throw Error(
      "Param check requires src/flows/routes.tsx; route tree is missing.",
    );
  const { routes, problems } = noteRoutes(src);
  if (problems.length)
    throw Error(
      "Param check could not read the route tree:\n" + problems.join("\n"),
    );
  const errors = [];
  for (const route of routes) {
    if (!/:\w+/u.test(route.path) || !route.component) continue;
    if (!route.file) {
      errors.push(route.fullPath + ": could not resolve the screen import");
      continue;
    }
    const base = "use" + posix.basename(route.file, ".tsx");
    const hooks = [base + ".ts", base + "Data.ts"].map((name) =>
      posix.join(posix.dirname(route.file), name),
    );
    if (
      !hooks.some(
        (path) => src.has(path) && usesRouterParams(src.read(path), path),
      )
    ) {
      errors.push(
        route.fullPath +
          ": screen never reads its route params in " +
          hooks.join(" or "),
      );
    }
  }
  if (errors.length) throw Error("Param check blocked:\n" + errors.join("\n"));
  console.log("✓ param routes read their params in the screen hooks");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
