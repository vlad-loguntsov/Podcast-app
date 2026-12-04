import { MagnifyingGlassIcon, XCircleIcon } from "@phosphor-icons/react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import type { SearchFieldProps } from "./SearchField.types";

/**
 * The one search field of the app (Browse search, Library, onboarding):
 * solid fill (`chrome`: the soft-fill colour, but opaque, so content scrolling
 * under a pinned field never shows through; PO 2026-12-03), 12px corners, bold magnifier, clear button while it has text.
 */
export function SearchField({
  value,
  onChange,
  placeholder,
  onClear,
  autoFocus,
}: SearchFieldProps) {
  return (
    <InputGroup variant="search">
      <InputGroupAddon className="pl-3.5 text-subtle-foreground [&>svg:not([class*='size-'])]:size-5 compact:pl-2.5 compact:[&>svg:not([class*='size-'])]:size-4">
        <MagnifyingGlassIcon weight="bold" />
      </InputGroupAddon>
      <InputGroupInput
        autoFocus={autoFocus}
        type="search"
        enterKeyHint="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="[&::-webkit-search-cancel-button]:hidden"
      />
      {value && onClear && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            variant="plain"
            size="icon-sm"
            aria-label="Clear search"
            onClick={onClear}
            className="text-subtle-foreground [&_svg:not([class*='size-'])]:size-5"
          >
            <XCircleIcon weight="fill" />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
}
