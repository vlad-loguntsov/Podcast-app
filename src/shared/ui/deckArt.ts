// Fixed layouts for the art on system deck cards (hi-fi .fan and .scatter).
// Static class strings so Tailwind sees them; the cards pick them by index.

/** Continue listening: three covers fanned out, the middle one on top. */
export const deckFanClasses = [
  "-translate-x-[58px] translate-y-[10px] -rotate-[13deg]",
  "z-10",
  "translate-x-[58px] translate-y-[10px] rotate-[13deg]",
];

/** Find more teams: eight logo spots (size, left, top) inside 220×140. */
export const deckScatterClasses = [
  "size-[60px] left-[80px] top-[38px] z-10",
  "size-[50px] left-[12px] top-[50px]",
  "size-[52px] left-[154px] top-[46px]",
  "size-[40px] left-[58px] top-0",
  "size-[34px] left-[6px] top-[6px]",
  "size-[30px] left-[152px] top-[2px]",
  "size-[32px] left-[126px] top-[108px]",
  "size-[26px] left-[44px] top-[112px]",
];

/** Monogram fills for clubs without a logo (theme chart colours). */
export const deckMonogramClasses = [
  "bg-chart-5",
  "bg-chart-4",
  "bg-chart-3",
  "bg-chart-1",
];
