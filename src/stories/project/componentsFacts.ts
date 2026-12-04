import type { ComponentEntry } from "./componentsAnalysis";
import { closestNotes, labelOverrides, signalNotes } from "./componentsNotes";

export type ComponentFact = { term: string; text: string };

/** Where the component lives. */
export const placeOf = ({ area, flow }: ComponentEntry) =>
  area === "kit"
    ? "components/ui"
    : area === "shared"
      ? "shared/ui"
      : `flows/${flow}`;

/** The lines under a component's name, for its label. */
export function factsOf(entry: ComponentEntry): ComponentFact[] {
  const facts: ComponentFact[] = [];
  const add = (term: string, text?: string) => {
    if (text) facts.push({ term, text });
  };
  const override = labelOverrides[entry.name]?.reason;

  if (entry.label === "custom-kit") {
    add("Added", entry.addedVariants.join("; "));
    if (entry.addedVariants.length === 0)
      add("Changed", "Styles in its file, no new variants");
  }

  if (entry.label === "own") {
    const signals = entry.signals.map((signal) => signalNotes[signal]);
    add(
      "Why own",
      entry.reason ??
        override ??
        signals.map((signal) => signal.reason).join(" "),
    );
    add(
      "Approved",
      entry.approved ??
        (entry.signals[0] === "wrapper"
          ? `Through ${entry.ownParts.join(", ")}`
          : "No approval in the file"),
    );
    add(
      "Closest in the kit",
      closestNotes[entry.name] ??
        signals.map((signal) => signal.closest).join(" "),
    );
  }

  add("From the kit", entry.kit.join(", "));
  add("Our parts", entry.parts.join(", "));
  if (entry.label !== "own") {
    add("Own parts inside", entry.ownParts.join(", "));
    add("Note", override);
  }
  return facts;
}
