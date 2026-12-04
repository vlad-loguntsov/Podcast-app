import type { ChangeEvent } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { SearchField } from "@/shared/ui/SearchField";

export function UsersFilterBar({
  query,
  filter,
  filters,
  onQueryChange,
  onQueryClear,
  onFilterChange,
}: {
  query: string;
  filter: string;
  filters: { value: string; label: string; count?: number }[];
  onQueryChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onQueryClear: () => void;
  onFilterChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <div className="w-full sm:w-64">
        <SearchField
          value={query}
          placeholder="Name, email or ID"
          onChange={onQueryChange}
          onClear={onQueryClear}
        />
      </div>
      <ToggleGroup
        type="single"
        variant="chip"
        aria-label="Show"
        className="max-w-full flex-wrap"
        value={filter}
        onValueChange={onFilterChange}
      >
        {filters.map((item) => (
          <ToggleGroupItem key={item.value} value={item.value}>
            {item.label}
            <span className="opacity-60 max-sm:hidden">{item.count}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
