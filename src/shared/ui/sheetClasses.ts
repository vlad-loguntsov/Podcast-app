// Shared class strings for the body of every sheet and dialog (T-030). The
// frame itself (handle, 28px top corners, scrim, max height, safe-area bottom,
// left-aligned header, footer buttons) lives in components/ui/drawer.tsx and
// alert-dialog.tsx; these strings cover what goes inside it.

/** Soft edges of any sheet body that scrolls under the fixed header (T-043):
 *  content fades out along the eased edge-fade curve as it goes under the header
 *  or the footer, with no line. Scroll-driven, so the fade appears only once
 *  content is under an edge; a body that fits never shows it. One utility in
 *  theme.css (`sheet-scroll-fade`), used by every scrolling sheet body. */
export const sheetScrollFadeClass = "sheet-scroll-fade";

/** Scrolling body under the header: 16px sides, groups 12px apart. */
export const sheetBodyClass = `flex min-h-0 flex-col gap-3 overflow-y-auto overscroll-contain px-4 *:shrink-0 ${sheetScrollFadeClass}`;

/** Header laid out as a row: context media on the left, title and description. */
export const sheetHeaderRowClass = "flex-row items-center gap-3";

/** Title block next to the header media. */
export const sheetHeaderTextClass = "flex min-w-0 flex-1 flex-col gap-0.5";

/** Context media in a header: a 48px cover with the 7px cover radius. */
export const sheetCoverClass = "size-12 shrink-0 rounded-sm object-cover";

/** Context media in a header: a 48px icon tile, for sheets about the app itself. */
export const sheetIconMediaClass =
  "grid size-12 shrink-0 place-items-center rounded-xl bg-fill-soft text-foreground [&_svg]:size-6";

/** The same 48px icon tile in the destructive tint, for destructive confirms. */
export const sheetIconMediaDestructiveClass =
  "grid size-12 shrink-0 place-items-center rounded-xl bg-destructive-soft text-destructive [&_svg]:size-6";

/** A group of action rows on one soft-fill card, like a Settings group (D14). */
export const sheetGroupClass =
  "flex flex-col overflow-hidden rounded-xl bg-fill-soft";

/** One action row: 7px icon tile + label, full width, rounded only by its card.
 *  Label at the content level (88%, D5): the sheet title above is the focus. */
export const sheetRowClass =
  "press-row h-14 w-full justify-start gap-3 rounded-none px-3.5 text-content-foreground [--press-row-inset:0] [--press-row-radius:0]";

/** The destructive row: label and tile in the destructive colour. */
export const sheetRowDestructiveClass =
  "press-row h-14 w-full justify-start gap-3 rounded-none px-3.5 text-destructive hover:text-destructive [--press-row-inset:0] [--press-row-radius:0]";

/** 32px icon tile at the start of an action row (7px corners, as in Settings). */
export const sheetRowTileClass =
  "grid size-8 shrink-0 place-items-center rounded-sm bg-fill-soft [&_svg]:size-[18px]!";

/** Row tile of a destructive row. */
export const sheetRowTileDestructiveClass =
  "grid size-8 shrink-0 place-items-center rounded-sm bg-destructive-soft [&_svg]:size-[18px]!";

/** Body that scrolls under a footer: room at the end so the last block clears
 *  the footer's fade (pair with sheetScrollFooterClass). */
export const sheetScrollBodyClass = `relative flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-4 pb-6 *:shrink-0 ${sheetScrollFadeClass}`;

/** Footer over a scrolling body. The body's own soft edge (sheetScrollFadeClass)
 *  fades content out above it with the same curve as under the header, so the
 *  footer paints no gradient of its own (T-043; was a linear popover fade). */
export const sheetScrollFooterClass = "relative pt-3";

/** A section label inside a sheet body (Teams, Achievements, Links): content
 *  level (D25), quieter than the sheet title by size only. */
export const sheetSectionLabelClass = "text-content-foreground";

/** Header of a decision (confirm sheet or dialog): the object sits above the
 *  question, everything left-aligned (D22). */
export const sheetDecisionHeaderClass = "gap-1";

/** The object a decision is about, 64px, above the title: the crest, cover or
 *  photo of the page the sheet came from (D10: round for teams, hosts and
 *  people; shows add sheetObjectSquareClass). Holds the badge. */
export const sheetObjectClass =
  "relative mb-3 size-16 shrink-0 self-start compact:size-10";

/** The object's image (an Avatar root): round by default. */
export const sheetObjectImageClass = "size-16 after:hidden";

/** Square cover variant (shows): the medium radius (~10px, D2) at 64px,
 *  the nearest token to the 10px that keeps it concentric with 7px covers
 *  at 48px. */
export const sheetObjectSquareClass = "rounded-md *:rounded-md";

/** Small badge on the object that names the action (log out). */
export const sheetObjectBadgeClass =
  "absolute -right-1 -bottom-1 grid size-7 place-items-center rounded-full bg-foreground text-background ring-4 ring-popover [&_svg]:size-3.5";

/** The same badge for a destructive decision (unfollow, delete). */
export const sheetObjectBadgeDestructiveClass =
  "absolute -right-1 -bottom-1 grid size-7 place-items-center rounded-full bg-destructive text-destructive-foreground ring-4 ring-popover compact:size-4 compact:ring-2 [&_svg]:size-3.5 compact:[&_svg]:size-2.5";

/** What a decision changes, one line each, on one soft card: concrete, never
 *  a vague "it will be removed". */
export const sheetConsequencesClass =
  "flex flex-col gap-3 rounded-xl bg-fill-soft p-4";

/** One consequence: a muted 18px icon and the sentence at the content level. */
export const sheetConsequenceClass =
  "flex items-start gap-3 text-content-foreground [&_svg]:mt-0.5 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:text-muted-foreground";
