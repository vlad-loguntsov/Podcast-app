// Works out where each component comes from by reading its source, so the
// labels in Project/Components can't go stale. No list of components is kept
// here; the few cases code can't decide are in componentsNotes.ts.

export type ComponentLabel = "kit" | "custom-kit" | "built" | "text" | "own";
export type ComponentArea = "kit" | "shared" | "flow";
export type OwnSignal =
  | "control"
  | "gesture"
  | "overlay"
  | "disclosure"
  | "rail"
  | "media"
  | "card"
  | "row"
  | "link"
  | "drawing"
  | "wrapper";

export type ComponentEntry = {
  /** Path under src/, e.g. "shared/ui/Deck.tsx". */
  path: string;
  name: string;
  area: ComponentArea;
  /** The flow folder, for components local to one flow. */
  flow?: string;
  label: ComponentLabel;
  /** Kit components only: false when no screen or shared component uses it. */
  used: boolean;
  /** Variants and sizes we added to a kit component: "variant: glass, soft". */
  addedVariants: string[];
  /** Kit components it is assembled from. */
  kit: string[];
  /** Our own components it is assembled from. */
  parts: string[];
  /** Parts that are labelled Own. */
  ownParts: string[];
  /** What it builds by hand, strongest first. */
  signals: OwnSignal[];
  /** From the file's `@custom` header. */
  reason?: string;
  approved?: string;
  /** Opens over the page or fills the screen, so it needs its own frame. */
  fullScreen: boolean;
};

export type SourceMap = Record<string, string>;
export type LabelOverride = { label: ComponentLabel; signal?: OwnSignal };

const COMMENT_OR_STRING =
  /"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g;
const stripComments = (source: string) =>
  source.replace(COMMENT_OR_STRING, (match) =>
    match.startsWith("/") ? "" : match,
  );

const fileName = (path: string) =>
  path.slice(path.lastIndexOf("/") + 1).replace(/\.tsx?$/, "");
const titleCase = (kebab: string) =>
  kebab.replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase());

// ---------------------------------------------------------------- imports

type Import = { names: string[]; spec: string };

function importsOf(code: string): Import[] {
  return [
    ...code.matchAll(/import\s+(type\s+)?([^;]*?)\s+from\s+["']([^"']+)["']/g),
  ]
    .filter((match) => !match[1])
    .map((match) => ({
      spec: match[3],
      names: match[2]
        .replace(/[{}]/g, "")
        .split(",")
        .map((name) => name.trim())
        .filter((name) => name && !name.startsWith("type "))
        .map((name) => name.split(/\s+as\s+/).pop()!),
    }))
    .filter((item) => item.names.length > 0);
}

function resolve(from: string, spec: string, sources: SourceMap) {
  let path = "";
  if (spec.startsWith("@/")) path = spec.slice(2);
  else if (spec.startsWith(".")) {
    const parts = from.split("/").slice(0, -1);
    for (const part of spec.split("/")) {
      if (part === "..") parts.pop();
      else if (part !== ".") parts.push(part);
    }
    path = parts.join("/");
  }
  return [`${path}.tsx`, `${path}.ts`].find((file) => file in sources);
}

// -------------------------------------------------------------- kit files

/**
 * Every class list in a kit file. Formatting, imports and the icon set (icon
 * names and the Phosphor `weight`) never show up here, so a file that only
 * went through those reads as unchanged.
 */
function classLists(source: string) {
  const code = stripComments(source)
    .replace(/import\s[^;]*?from\s+["'][^"']+["']/g, "")
    .replace(/\bweight="\w+"/g, "");
  return (code.match(/"[^"\n]*"|'[^'\n]*'/g) ?? [])
    .map((text) => text.slice(1, -1))
    .filter((text) => /[\s-]/.test(text.trim()))
    .sort()
    .join("\n");
}

/** Reads "group: option" pairs out of the `variants` maps of a kit file. */
function variantKeys(source: string) {
  const code = stripComments(source);
  const found = new Set<string>();
  for (const start of code.matchAll(/(\bvariants:|\w+Variants\s*=)\s*\{/g)) {
    const nested = start[1] === "variants:";
    let depth = 1;
    let group = "variant";
    const tokens =
      /"(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|[\w$]+(?=\s*:)|[{}]/g;
    tokens.lastIndex = start.index + start[0].length;
    for (
      let token = tokens.exec(code);
      token && depth > 0;
      token = tokens.exec(code)
    ) {
      const text = token[0];
      if (text === "{") depth += 1;
      else if (text === "}") depth -= 1;
      else if (/^\s*:/.test(code.slice(tokens.lastIndex))) {
        const key = text.replace(/"/g, "");
        if (nested && depth === 1) group = key;
        else if (depth === (nested ? 2 : 1)) found.add(`${group}: ${key}`);
      }
    }
  }
  return found;
}

function addedVariants(source: string, original: string) {
  const before = variantKeys(original);
  const groups = new Map<string, string[]>();
  for (const key of variantKeys(source)) {
    const [group, option] = key.split(": ");
    if (before.has(key) || option === "default") continue;
    groups.set(group, [...(groups.get(group) ?? []), option]);
  }
  return [...groups].map(
    ([group, options]) => `${group}: ${options.join(", ")}`,
  );
}

// -------------------------------------------------------------------- JSX

type Tag = { name: string; attrs: string; slotted: boolean };

/** Opening tags with their attributes. `slotted`: a kit component renders as it (asChild). */
function tagsOf(code: string, kitNames: Set<string>): Tag[] {
  const tags: Tag[] = [];
  const stack: Tag[] = [];
  const opener = /(?<![\w$)\]])<(\/?)([A-Za-z][\w.]*)?(?=[\s/>])/g;
  for (let match = opener.exec(code); match; match = opener.exec(code)) {
    let end = opener.lastIndex;
    let braces = 0;
    let quote = "";
    for (; end < code.length; end += 1) {
      const char = code[end];
      if (quote) {
        if (char === quote) quote = "";
      } else if (char === '"' || char === "`") quote = char;
      else if (char === "{") braces += 1;
      else if (char === "}") braces -= 1;
      else if (char === ">" && braces === 0) break;
    }
    // Keep reading inside attributes too: they can hold JSX of their own.
    if (match[1]) {
      stack.pop();
      continue;
    }
    const attrs = code.slice(opener.lastIndex, end);
    const parent = stack.at(-1);
    const tag = {
      name: match[2] ?? "",
      attrs,
      slotted:
        !!parent &&
        (kitNames.has(parent.name) || parent.slotted) &&
        /\basChild\b/.test(parent.attrs),
    };
    tags.push(tag);
    if (!attrs.trimEnd().endsWith("/")) stack.push(tag);
    opener.lastIndex = end;
  }
  return tags;
}

const CONTROL_ROLE =
  /\brole="(?:listbox|option|menu|menuitem|slider|switch|checkbox|radio|tab|tablist|dialog|button|combobox)"/;
const GESTURE = /\bon(?:PointerDown|TouchStart|MouseDown|Wheel|KeyDown)=/;
const GESTURE_HELPER = /addEventListener\(\s*"pointerdown"/;
const SIGNAL_ORDER: OwnSignal[] = [
  "control",
  "gesture",
  "overlay",
  "media",
  "disclosure",
  "rail",
  "card",
  "row",
  "link",
];

/** What a component builds by hand instead of taking it from the kit. */
function ownSignals(tags: Tag[], kitNames: Set<string>, helpers: string[]) {
  const found = new Set<OwnSignal>();
  for (const { name, attrs, slotted } of tags) {
    const raw = /^[a-z]/.test(name) || name === "Link";
    if (CONTROL_ROLE.test(attrs)) found.add("control");
    if (/\baria-expanded=/.test(attrs)) found.add("disclosure");
    if (kitNames.has(name) || !raw) continue;
    if (GESTURE.test(attrs)) found.add("gesture");
    if (name !== "Link" && /\bonClick=/.test(attrs) && !slotted)
      found.add(/\binset-0\b/.test(attrs) ? "overlay" : "control");
    if (/^(?:video|audio)$/.test(name) && /\bref=/.test(attrs))
      found.add("media");
    if (/\bsnap-x\b/.test(attrs)) found.add("rail");
    if (slotted) continue;
    if (/\bpress-card\b/.test(attrs)) found.add("card");
    if (/\bpress-row\b/.test(attrs)) found.add("row");
    if (/\bpress-control\b/.test(attrs)) found.add("link");
  }
  if (helpers.some((code) => GESTURE_HELPER.test(code))) found.add("gesture");
  return SIGNAL_ORDER.filter((signal) => found.has(signal));
}

// ------------------------------------------------------------- our files

const isComponentFile = (path: string) =>
  path.endsWith(".tsx") &&
  (path.startsWith("shared/ui/") ||
    // Screens, the view a screen renders as a whole, and system folders are
    // not components.
    (/^flows\/[^_/]+\//.test(path) && !/(?:Screen|View)\.tsx$/.test(path)));

const unique = (items: string[]) => [...new Set(items)].sort();

function readOwn(
  path: string,
  sources: SourceMap,
): ComponentEntry & { partPaths: string[] } {
  const source = sources[path];
  const code = stripComments(source);
  const kitNames = new Set<string>();
  const kit: string[] = [];
  const partPaths: string[] = [];
  const helpers: string[] = [];
  for (const { spec, names } of importsOf(code)) {
    const file = resolve(path, spec, sources);
    if (!file) continue;
    if (file.startsWith("components/ui/")) {
      names.forEach((name) => kitNames.add(name));
      kit.push(titleCase(fileName(file)));
    } else if (isComponentFile(file)) {
      if (fileName(file) !== "typography") partPaths.push(file);
    } else {
      helpers.push(stripComments(sources[file]));
      // A helper can carry a kit look (`toggleVariants`).
      for (const item of importsOf(helpers.at(-1)!)) {
        const target = resolve(file, item.spec, sources);
        if (target?.startsWith("components/ui/"))
          kit.push(titleCase(fileName(target)));
      }
    }
  }
  const header = source.match(/^\s*\/\*\*[\s\S]*?\*\//)?.[0] ?? "";
  return {
    path,
    name: fileName(path) === "typography" ? "Heading, Text" : fileName(path),
    area: path.startsWith("flows/") ? "flow" : "shared",
    flow: path.match(/^flows\/([^/]+)/)?.[1],
    label: "text",
    used: true,
    addedVariants: [],
    kit: unique(kit),
    parts: unique(partPaths.map(fileName)),
    partPaths,
    ownParts: [],
    signals: ownSignals(tagsOf(code, kitNames), kitNames, helpers),
    reason: header.match(/@custom[ \t]+(.+?)[ \t]*$/m)?.[1],
    approved: header.match(/@approved[ \t]+(.+?)[ \t]*$/m)?.[1],
    fullScreen:
      kit.some((name) => /^(?:Drawer|Dialog|AlertDialog|Sheet)$/.test(name)) ||
      /["\s](?:fixed|min-h-dvh)\s/.test(code),
  };
}

/**
 * `sources`: every .ts/.tsx under components/ui, shared and flows, keyed by
 * its path under src/. `originals`: the shipped kit files by file name.
 */
export function analyseComponents(
  sources: SourceMap,
  originals: SourceMap,
  overrides: Record<string, LabelOverride | undefined>,
): ComponentEntry[] {
  const usedKit = new Set<string>();
  for (const [path, source] of Object.entries(sources)) {
    if (path.startsWith("components/ui/") || path.startsWith("flows/_"))
      continue;
    for (const { spec } of importsOf(stripComments(source)))
      if (spec.startsWith("@/components/ui/"))
        usedKit.add(`${spec.slice(2)}.tsx`);
  }

  const kit = Object.keys(sources)
    .filter((path) => /^components\/ui\/[^/]+\.tsx$/.test(path))
    .map((path): ComponentEntry => {
      const original = originals[fileName(path)];
      const changed =
        original === undefined ||
        classLists(sources[path]) !== classLists(original);
      return {
        path,
        name: titleCase(fileName(path)),
        area: "kit",
        label: changed ? "custom-kit" : "kit",
        used: usedKit.has(path),
        addedVariants: original ? addedVariants(sources[path], original) : [],
        kit: [],
        parts: [],
        ownParts: [],
        signals: [],
        fullScreen: false,
      };
    });

  const own = new Map(
    Object.keys(sources)
      .filter(isComponentFile)
      .map((path) => [path, readOwn(path, sources)]),
  );
  const settled = new Set<string>();
  const settle = (path: string) => {
    const entry = own.get(path);
    if (!entry || settled.has(path)) return entry;
    settled.add(path);
    const parts = entry.partPaths.map(settle).filter((part) => !!part);
    const override = overrides[entry.name];
    entry.ownParts = parts
      .filter((part) => part.label === "own")
      .map((part) => part.name);
    if (override) {
      entry.label = override.label;
      if (override.signal) entry.signals = [override.signal];
    } else if (entry.reason || entry.signals.length > 0) entry.label = "own";
    else if (
      entry.kit.length > 0 ||
      parts.some((part) => part.label === "built")
    )
      entry.label = "built";
    else if (entry.ownParts.length > 0) {
      entry.label = "own";
      entry.signals = ["wrapper"];
    }
    return entry;
  };
  [...own.keys()].forEach(settle);

  return [...kit, ...own.values()].sort((left, right) =>
    left.name.localeCompare(right.name),
  );
}
