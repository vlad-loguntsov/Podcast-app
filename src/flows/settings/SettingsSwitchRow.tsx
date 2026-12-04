import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { SettingsSwitchRowProps } from "./SettingsSwitchRow.types";
import { useSettingsSwitchRow } from "./useSettingsSwitchRow";

/**
 * A settings row with a switch at the right end (no checkboxes on a phone).
 * The label is tied to the switch, so tapping the text toggles it too.
 */
export function SettingsSwitchRow({
  id,
  label,
  description,
  media,
  checked,
  onToggle,
}: SettingsSwitchRowProps) {
  const { switchId, onCheckedChange } = useSettingsSwitchRow({ id, onToggle });
  return (
    <Item role="listitem" className="flex-nowrap p-3.5">
      {media && <ItemMedia>{media}</ItemMedia>}
      <ItemContent className="min-w-0">
        <ItemTitle className="w-full text-content-foreground">
          <Label htmlFor={switchId}>{label}</Label>
        </ItemTitle>
        {description && (
          <ItemDescription className="text-subtle-foreground">
            {description}
          </ItemDescription>
        )}
      </ItemContent>
      <ItemActions>
        <Switch
          id={switchId}
          checked={checked}
          onCheckedChange={onCheckedChange}
        />
      </ItemActions>
    </Item>
  );
}
