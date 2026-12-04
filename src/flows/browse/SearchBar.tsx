import { Button } from "@/components/ui/button";
import { SearchField } from "@/shared/ui/SearchField";
import type { SearchBarProps } from "./SearchBar.types";

/**
 * Browse's search bar (PD-23, T-034): one live field that stays mounted in
 * both modes, so entering search never swaps it. On Browse it is the field
 * alone; focusing it turns the page into search, and Cancel slides in at the
 * right (width and fade, 200ms). Focus events bubble up so the page can
 * enter search and hide the tab bar while typing.
 */
export function SearchBar({
  searching,
  autoFocus,
  value,
  onChange,
  onClear,
  onCancel,
  onFocus,
  onBlur,
}: SearchBarProps) {
  return (
    <div
      data-searching={searching}
      onFocus={onFocus}
      onBlur={onBlur}
      className="group/bar flex items-center"
    >
      <div className="min-w-0 flex-1">
        <SearchField
          autoFocus={autoFocus}
          value={value}
          onChange={onChange}
          onClear={onClear}
          placeholder="Teams, shows, hosts"
        />
      </div>
      <div
        inert={!searching}
        className="grid grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity] duration-200 ease-out group-data-[searching=true]/bar:grid-cols-[1fr] group-data-[searching=true]/bar:opacity-100 motion-reduce:transition-none"
      >
        <div className="min-w-0 overflow-hidden">
          <Button
            variant="plain"
            onClick={onCancel}
            className="ml-2 h-11 px-2 text-foreground"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
