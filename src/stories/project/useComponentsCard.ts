import type { ComponentEntry } from "./componentsAnalysis";
import { factsOf, placeOf } from "./componentsFacts";
import { labelNotes } from "./componentsNotes";

export const useComponentsCard = (entry: ComponentEntry) => ({
  place: placeOf(entry),
  label: labelNotes[entry.label].title,
  facts: factsOf(entry),
});
