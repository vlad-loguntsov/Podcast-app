import { Toggle } from "@/components/ui/toggle";

/**
 * Filter chips over the one result list (PD-23): All · Teams · Shows ·
 * Episodes · Hosts. One is always selected; All is the default.
 */
export function SearchFilters({
  chips,
}: {
  chips: { id: string; label: string; active: boolean; onSelect: () => void }[];
}) {
  return (
    <div
      role="group"
      aria-label="Filter results"
      className="-mx-4 flex gap-1.5 overflow-x-auto px-4 no-scrollbar"
    >
      {chips.map((chip) => (
        <Toggle
          key={chip.id}
          variant="chip"
          pressed={chip.active}
          onClick={chip.onSelect}
        >
          {chip.label}
        </Toggle>
      ))}
    </div>
  );
}
