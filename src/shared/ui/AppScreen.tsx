import { Toaster } from "@/components/ui/sonner";
import { TabBar } from "./TabBar";
import type { AppScreenProps } from "./AppScreen.types";
import { TOAST_OVER_MINI, TOAST_OVER_TABS } from "./appScreenChrome";
import { pageLayerRef } from "./screenTransition";

/**
 * The frame of every logged-in screen: a centred phone column (max 430px),
 * the page layer, the bottom chrome and one toaster.
 *
 * - Page layer: the screen's content. It is the only part that moves in a
 *   screen transition (push slides in from the right, Back slides out, tabs
 *   cross-fade; see screenTransition.ts). It starts at `--safe-top`; top bars
 *   reach up under the status bar themselves (ScreenHeader, ProgressiveBlur),
 *   so content scrolls under the status bar.
 * - Bottom chrome: the tab bar flush with the bottom edge (the home-indicator
 *   inset is its inner padding) and, when the screen passes one, the
 *   mini-player right above it, both inside one background gradient that is
 *   clear at the top. With the chrome hidden (onboarding, Home intro) the
 *   content gets no bottom padding, so full-height screens don't scroll.
 * - The toaster follows the theme (pass `toastTheme="dark"` on always-dark
 *   surfaces). Sticky headers inside use top-(--devbar-height) (P6).
 */
export function AppScreen({
  tab,
  miniPlayer,
  chromeHidden,
  toastTheme,
  onTabReselect,
  children,
}: AppScreenProps) {
  return (
    <div
      data-app-page
      className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background text-foreground"
    >
      <div
        ref={pageLayerRef}
        className={`relative z-10 flex flex-1 flex-col pt-(--safe-top) data-[screen-anim=pop]:bg-background data-[screen-anim=push]:bg-background data-[screen-anim=push]:shadow-push ${
          chromeHidden
            ? "pb-0"
            : miniPlayer
              ? "pb-[calc(var(--safe-bottom)+var(--tabbar-h)+5.5rem)]"
              : "pb-[calc(var(--safe-bottom)+var(--tabbar-h)+1.25rem)]"
        }`}
      >
        {children}
      </div>
      <div
        data-hidden={chromeHidden}
        className="group/chrome pointer-events-none fixed inset-x-0 bottom-0 z-40 mx-auto flex w-full max-w-[430px] flex-col gap-1 pt-6 pb-(--safe-bottom)"
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 edge-fade edge-fade-b [--edge-fade-size:75%] transition-opacity duration-500 group-data-[hidden=true]/chrome:opacity-0"
        />
        {miniPlayer && (
          <div className="pointer-events-auto px-2">{miniPlayer}</div>
        )}
        <div className="pointer-events-auto transition-[translate,opacity] duration-500 ease-[cubic-bezier(.22,.8,.24,1)] group-data-[hidden=true]/chrome:pointer-events-none group-data-[hidden=true]/chrome:translate-y-[150%] group-data-[hidden=true]/chrome:opacity-0">
          <TabBar active={tab} onReselect={onTabReselect} />
        </div>
      </div>
      <Toaster
        theme={toastTheme}
        position="bottom-center"
        offset={{ bottom: miniPlayer ? TOAST_OVER_MINI : TOAST_OVER_TABS }}
        mobileOffset={{
          bottom: miniPlayer ? TOAST_OVER_MINI : TOAST_OVER_TABS,
        }}
      />
    </div>
  );
}
