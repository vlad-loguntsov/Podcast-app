import { createRequire } from "node:module";
import { posix } from "node:path";
import { readMarker } from "./check-custom.mjs";

const require = createRequire(import.meta.url);
const moduleFile = /\.module\.(?:css|scss|sass|less)$/u;
const statePseudos = new Set([
  ":hover",
  ":focus",
  ":focus-visible",
  ":focus-within",
  ":active",
  ":checked",
]);
const trueState = new Set([
  "aria-selected",
  "aria-checked",
  "aria-pressed",
  "data-selected",
  "data-checked",
  "data-active",
]);
const typography = /^(?:font(?:-size|-weight)?|line-height|letter-spacing)$/iu;
const rawHex = /(?:^|[\s,(])#[a-f0-9]{3,8}(?=$|[^\w-])/iu;

function isState(node) {
  if (node.type === "pseudo") return statePseudos.has(node.value.toLowerCase());
  if (node.type !== "attribute") return false;
  const attribute = node.attribute.toLowerCase();
  if (attribute === "data-state")
    return (
      node.operator === "=" &&
      ["selected", "checked", "active", "on"].includes(node.value)
    );
  if (!trueState.has(attribute)) return false;
  return node.operator === "="
    ? node.value === "true"
    : !node.operator && attribute.startsWith("data-");
}

function inspectCss(css, path, textException, fail) {
  const postcss = require("postcss");
  const parseSelector = require("postcss-selector-parser");
  const root = postcss.parse(css, { from: path });
  let usedTextException = false;
  root.walkAtRules((rule) => {
    if (!["media", "supports", "container"].includes(rule.name))
      fail(
        "only conditional wrappers around interactive state rules are allowed",
      );
  });
  root.walkRules((rule) => {
    const selectors = parseSelector().astSync(rule.selector);
    for (const selector of selectors.nodes) {
      if (
        !selector.nodes.some((node) => node.type === "class") ||
        !selector.nodes.some(isState) ||
        selector.nodes.some(
          (node) =>
            node.type === "nesting" ||
            (node.type === "pseudo" &&
              /^(?::global|:local)$/iu.test(node.value)),
        )
      ) {
        fail(
          "every selector branch must apply a hover, focus, active or selected state to a local class (" +
            rule.selector +
            ")",
        );
      }
    }
  });
  root.walkDecls((declaration) => {
    if (declaration.parent.type !== "rule")
      fail("declarations must be inside an interactive state rule");
    if (rawHex.test(declaration.value))
      fail("use theme tokens for colours in interactive state modules");
    if (typography.test(declaration.prop)) {
      if (textException) usedTextException = true;
      else
        fail(
          "use named theme text styles or mark an approved text style exception",
        );
    }
  });
  return usedTextException;
}

export function reportStyles(src) {
  const library = JSON.parse(src.read(".foundry/library.json") ?? "{}");
  const allowed = library.interactiveStates?.moduleExtension;
  const problems = [];
  for (const path of src.files.filter((path) => moduleFile.test(path))) {
    const fail = (message) => problems.push(path + ": " + message);
    const name = posix.basename(path).replace(moduleFile, "");
    const component = posix.join(posix.dirname(path), name + ".tsx");
    if (!allowed || !path.endsWith(".module." + allowed)) {
      fail("use the library's interactive states recipe");
      continue;
    }
    if (!src.has(component))
      fail("put the module next to its matching component");
    const source = src.read(path);
    const textException = [source, src.read(component)]
      .map((text) => text && readMarker(text, "@text-style-exception"))
      .find((marker) => marker && !marker.error);
    try {
      const withoutComments = source.replace(
        /\/\*[\s\S]*?\*\/|^[ \t]*\/\/.*$/gmu,
        "",
      );
      if (
        allowed === "scss" &&
        /@(?!(?:media|supports|container)\b)[a-z-]+\b|\$[a-z_-]|#\{/iu.test(
          withoutComments,
        )
      ) {
        fail("use CSS theme tokens and selectors in state modules");
        continue;
      }
      const css =
        allowed === "scss" ? require("sass").compileString(source).css : source;
      if (inspectCss(css, path, textException, fail)) {
        const { reason, approvedBy, date } = textException;
        console.log(
          "Approved text style exception: " +
            path +
            ". " +
            reason +
            " (approved by " +
            approvedBy +
            ", " +
            date +
            ")",
        );
      }
    } catch (error) {
      fail("could not read interactive state rules: " + error.message);
    }
  }
  if (problems.length)
    throw Error("Interactive states check blocked:\n" + problems.join("\n"));
}
