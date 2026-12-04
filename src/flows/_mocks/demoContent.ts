// The content a backend will deliver: teams, shows, episodes, news, shorts,
// people and their pictures. None of it lives in the app's code.
// - demo/content.json: the demo pack (kept outside this repository). When the
//   demo folder is present, the app shows it.
// - placeholder.json: neutral placeholders ("Team 1", grey covers) with the
//   same shape, shown when there is no demo pack.
// A developer replaces the lookups in the screens' data hooks, not this file.

import type { DemoContent } from "./demoContentTypes";

const packs = import.meta.glob<{ default: DemoContent }>(
  ["/src/flows/_mocks/placeholder.json", "/demo/content.json"],
  { eager: true },
);

export const demoContent = (
  packs["/demo/content.json"] ?? packs["/src/flows/_mocks/placeholder.json"]
).default;
