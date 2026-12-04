import { useState, type ChangeEvent } from "react";
import type { ComponentEntry, ComponentLabel } from "./componentsAnalysis";
import { labelNotes, labelOrder } from "./componentsNotes";
import { components } from "./componentsSources";

const countOf = (label: ComponentLabel) =>
  components.filter((entry) => entry.label === label).length;

const labels = labelOrder.map((id) => ({
  id,
  ...labelNotes[id],
  count: countOf(id),
}));

/** The filter and the name search, and the groups left after them. */
export function useComponentsCatalog() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const words = query.toLowerCase().replace(/\s+/g, "");
  const found = components.filter(
    (entry) =>
      (filter === "all" || entry.label === filter) &&
      entry.name.toLowerCase().includes(words),
  );
  const group = (id: string, title: string, entries: ComponentEntry[]) => ({
    id,
    title: `${title} · ${entries.length}`,
    entries,
  });
  const groups = [
    ...labels.map(({ id, title }) =>
      group(
        id,
        id === "kit" || id === "custom-kit" ? `${title}, in use` : title,
        found.filter((entry) => entry.label === id && entry.used),
      ),
    ),
    group(
      "unused",
      "In the kit, not used yet",
      found.filter((entry) => !entry.used),
    ),
  ].filter(({ entries }) => entries.length > 0);

  return {
    total: components.length,
    labels,
    filter,
    // A tap on the chip that is on turns it off: back to All.
    onFilterChange: (value: string) => setFilter(value || "all"),
    query,
    onQueryChange: (event: ChangeEvent<HTMLInputElement>) =>
      setQuery(event.target.value),
    groups,
  };
}
