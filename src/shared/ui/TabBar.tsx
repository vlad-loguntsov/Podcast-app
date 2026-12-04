import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import type { TabBarProps } from "./TabBar.types";
import { tabBarItems } from "./tabBarItems";
import { Caption } from "./Caption";

/**
 * Tab bar, flush with the bottom of the screen (PO 2026-12-03): a compact
 * 52px row with no fill of its own; it sits in AppScreen's background
 * gradient, which also carries the bottom inset. Inactive tabs are the
 * tertiary text colour, the active tab is plain full white (no pill,
 * PO 2026-12-03). Pass no `active` on pushed pages: the bar stays, nothing
 * is highlighted.
 * Tapping the active tab again follows its `reselectTo` when it has one
 * (Browse → search with the field focused, PD-23), or calls `onReselect`
 * when the screen handles it in place (Browse search, T-034).
 */
export function TabBar({ active, reselect = true, onReselect }: TabBarProps) {
  return (
    <nav
      aria-label="Main"
      className="flex h-(--tabbar-h) w-full px-2 text-foreground"
    >
      {tabBarItems.map((item) => (
        <Button
          key={item.id}
          asChild
          variant="plain"
          size="stack"
          data-active={item.id === active}
          className="group/tab h-full flex-1 gap-0.5 pt-1 text-subtle-foreground transition-[scale,color] duration-150 hover:text-foreground data-[active=true]:text-foreground [&_svg:not([class*='size-'])]:size-[22px]"
        >
          {item.id === active && onReselect ? (
            <Link to={item.to} aria-current="page" onClick={onReselect}>
              <span className="grid h-7 w-12 place-items-center rounded-full">
                <item.icon weight="fill" />
              </span>
              <Caption>{item.label}</Caption>
            </Link>
          ) : (
            <Link
              to={
                reselect && item.id === active && item.reselectTo
                  ? item.reselectTo
                  : item.to
              }
              aria-current={item.id === active ? "page" : undefined}
            >
              <span className="grid h-7 w-12 place-items-center rounded-full">
                <item.icon weight="fill" />
              </span>
              <Caption>{item.label}</Caption>
            </Link>
          )}
        </Button>
      ))}
    </nav>
  );
}
