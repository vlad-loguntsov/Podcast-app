// Reads the source of every component at build time and labels it.
import { analyseComponents, type SourceMap } from "./componentsAnalysis";
import { labelOverrides } from "./componentsNotes";

const kit = import.meta.glob<string>("../../components/ui/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
const own = import.meta.glob<string>(
  [
    "../../shared/**/*.{ts,tsx}",
    "../../flows/**/*.{ts,tsx}",
    "!../../flows/_*/**",
  ],
  { query: "?raw", import: "default", eager: true },
);
/** The kit files as the pack shipped them. */
const shipped = import.meta.glob<string>(
  "../../../.foundry/pack/payload/src/components/ui/*.tsx",
  { query: "?raw", import: "default", eager: true },
);

const rename = (files: SourceMap, toKey: (path: string) => string): SourceMap =>
  Object.fromEntries(
    Object.entries(files).map(([path, source]) => [toKey(path), source]),
  );

export const components = analyseComponents(
  rename({ ...kit, ...own }, (path) => path.replace("../../", "")),
  rename(shipped, (path) => path.replace(/^.*\/|\.tsx$/g, "")),
  labelOverrides,
);
