import { CaretLeftIcon } from "@phosphor-icons/react";
import { Heading } from "./typography";
import type { ScreenHeaderProps } from "./ScreenHeader.types";
import { ProgressiveBlur } from "./ProgressiveBlur";
import { TopBarButton } from "./TopBarButton";

/**
 * Screen header (hi-fi .header): optional back chevron, the screen title
 * (Heading 2, 24/30) and a right slot.
 *
 * Sticky headers are the app's top bar (D19): pinned under the DevBar via
 * top-(--devbar-height) (P6), they reach up under the status bar (they
 * cancel the page's `--safe-top` and pad it back inside, D17) and sit on the
 * shared ProgressiveBlur, so the page scrolls under them and stays visible.
 * No fill, no corners below. A plain header scrolls away with the page.
 */
export function ScreenHeader({
  title,
  onBack,
  right,
  sticky,
}: ScreenHeaderProps) {
  return (
    <header
      className={`z-30 ${
        sticky
          ? "sticky top-(--devbar-height) isolate -mt-(--safe-top) pt-(--safe-top)"
          : ""
      }`}
    >
      {sticky && <ProgressiveBlur />}
      <div className="flex h-14 items-center gap-2 px-4">
        {onBack && (
          <TopBarButton aria-label="Back" onClick={onBack} className="-ml-2">
            <CaretLeftIcon weight="bold" />
          </TopBarButton>
        )}
        <Heading level={2} as="h1" className="min-w-0 flex-1 truncate">
          {title}
        </Heading>
        {right && (
          <div className="flex shrink-0 items-center gap-2">{right}</div>
        )}
      </div>
    </header>
  );
}
