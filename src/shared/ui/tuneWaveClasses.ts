// The Tune sheet's team and topic chips are Toggle variant="chip" (D27); this
// only names the group, so the avatar, icon tile and check/plus inside can
// follow the chip's on state (group-data-[state=on]/chip).
export const chipClass = "group/chip";

/** A team crest or topic tile in a Tune pick chip: dimmed while not picked,
 * full colour once picked (the chip's on state). */
export const tunePickMediaClass =
  "opacity-40 grayscale transition-[opacity,filter] group-data-[state=on]/chip:opacity-100 group-data-[state=on]/chip:grayscale-0";
