import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Heading } from "@/shared/ui/typography";
import type { OnboardingAlertsProps } from "./OnboardingAlerts.types";

/**
 * Notifications step, under the deck (PD-29, PD-30): "Stay in the game" and
 * three switches, the same ones Settings › Notifications will show. The
 * label is tied to its switch, so tapping the text toggles it too.
 */
export function OnboardingAlerts({ alerts }: OnboardingAlertsProps) {
  return (
    <div className="px-4">
      <Heading level={3} as="h2" className="text-content-foreground">
        Stay in the game
      </Heading>
      <div role="list" className="mt-2 flex flex-col">
        {alerts.map((alert) => (
          <Item
            key={alert.id}
            role="listitem"
            className="min-h-14 flex-nowrap px-0 py-2"
          >
            <ItemContent className="min-w-0">
              <ItemTitle className="w-full">
                <Label htmlFor={alert.id}>{alert.label}</Label>
              </ItemTitle>
              <ItemDescription>{alert.description}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Switch
                id={alert.id}
                checked={alert.on}
                onCheckedChange={alert.onToggle}
              />
            </ItemActions>
          </Item>
        ))}
      </div>
    </div>
  );
}
