import { CaretLeftIcon } from "@phosphor-icons/react";
import { TopBarButton } from "@/shared/ui/TopBarButton";

/**
 * Top bar of the signed-out screens: only the back chevron. The screen
 * title sits below it as a large heading (auth wireframe frames 2–5), the
 * way mainstream sign-in screens do it.
 */
export function AuthTopBar({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex h-14 shrink-0 items-center px-4">
      <TopBarButton aria-label="Back" onClick={onBack} className="-ml-2">
        <CaretLeftIcon weight="bold" />
      </TopBarButton>
    </div>
  );
}
