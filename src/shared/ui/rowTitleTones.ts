import type { RowTitleTone } from "./RowTitle.types";

/** Text colour per RowTitle tone: the D25 emphasis levels 1–3, as the theme's tone-* utilities. */
export const rowTitleToneClass: Record<RowTitleTone, string> = {
  focus: "tone-focus",
  content: "tone-content",
  utility: "tone-utility",
};
