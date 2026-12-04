import { Link } from "@tanstack/react-router";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { ListRow } from "@/shared/ui/ListRow";
import type { SearchResultItem } from "./SearchResultRow.types";

/**
 * A clean search result row (PD-23 extras): artwork, title, type label with
 * context. No inline actions; the row opens the page. The picture's shape
 * follows the kind (D10, EntityThumb).
 */
export function SearchResultRow({
  title,
  label,
  image,
  monogram,
  to,
  kind,
  onOpen,
}: SearchResultItem) {
  return (
    <ListRow
      title={title}
      meta={label}
      media={<EntityThumb kind={kind} src={image} monogram={monogram} />}
      target={
        <Link
          to={to}
          onClick={onOpen}
          aria-label={title}
          className="absolute inset-0"
        />
      }
    />
  );
}
