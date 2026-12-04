import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Item } from "@/components/ui/item";
import type { SettingsLinkRowProps } from "./SettingsLinkRow.types";
import { SettingsLinkRowContent } from "./SettingsLinkRowContent";

/**
 * One settings row: icon tile, label (with an optional second line),
 * optional value and a chevron. A row
 * with `to` opens an in-app page, a row with `href` leaves the app (mailto),
 * a row with `onSelect` opens a sheet over the page, a row with none of them
 * is a read-only fact (no chevron).
 */
export function SettingsLinkRow({
  icon,
  label,
  value,
  description,
  to,
  href,
  onSelect,
}: SettingsLinkRowProps) {
  if (onSelect)
    return (
      <Item asChild role="listitem" variant="cell">
        <Button
          variant="ghost"
          onClick={onSelect}
          className="h-auto justify-start border-0 text-left"
        >
          <SettingsLinkRowContent
            icon={icon}
            label={label}
            value={value}
            description={description}
            chevron
          />
        </Button>
      </Item>
    );
  if (to)
    return (
      <Item asChild role="listitem" variant="cell">
        <Link to={to}>
          <SettingsLinkRowContent
            icon={icon}
            label={label}
            value={value}
            description={description}
            chevron
          />
        </Link>
      </Item>
    );
  if (href)
    return (
      <Item asChild role="listitem" variant="cell">
        <a href={href}>
          <SettingsLinkRowContent
            icon={icon}
            label={label}
            value={value}
            description={description}
            chevron
          />
        </a>
      </Item>
    );
  return (
    <Item role="listitem" className="flex-nowrap p-3.5">
      <SettingsLinkRowContent
        icon={icon}
        label={label}
        value={value}
        description={description}
        chevron={false}
      />
    </Item>
  );
}
