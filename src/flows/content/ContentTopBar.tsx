import { CaretLeftIcon, DotsThreeIcon } from "@phosphor-icons/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProgressiveBlur } from "@/shared/ui/ProgressiveBlur";
import type { ContentTopBarProps } from "./ContentTopBar.types";
import { TopBarButton } from "@/shared/ui/TopBarButton";

/**
 * Top bar of the content pages. At the top of a page only Back and ⋯ float
 * (on glass when the page starts on imagery); after scrolling past the hero
 * the bar shows a compact title and action on the shared ProgressiveBlur
 * (PD-26, D11, D19), so the page stays visible under it.
 * Fixed chrome sits under the DevBar (P6).
 */
export function ContentTopBar({
  compact,
  overImage,
  onBack,
  title,
  action,
  menu,
}: ContentTopBarProps) {
  return (
    <div className="fixed inset-x-0 top-(--devbar-height) isolate z-30 mx-auto w-full max-w-[430px] pt-(--safe-top)">
      <ProgressiveBlur visible={compact} />
      <div className="flex h-14 items-center gap-2 px-3">
        <TopBarButton
          variant={overImage && !compact ? "glass" : "plain"}
          aria-label="Back"
          onClick={onBack}
          className="shrink-0"
        >
          <CaretLeftIcon weight="bold" />
        </TopBarButton>
        <div
          aria-hidden={!compact}
          className={`flex min-w-0 flex-1 items-center gap-2.5 transition-[opacity,transform] duration-200 ${
            compact
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-1 opacity-0"
          }`}
        >
          {title}
        </div>
        {compact && action}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <TopBarButton
              variant={overImage && !compact ? "glass" : "plain"}
              aria-label="More options"
              className="shrink-0"
            >
              <DotsThreeIcon weight="bold" />
            </TopBarButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-48">
            {menu.map((item) => (
              <DropdownMenuItem
                key={item.label}
                variant={item.destructive ? "destructive" : "default"}
                onSelect={item.onSelect}
                className="h-10 gap-3"
              >
                <item.icon weight="fill" />
                {item.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
