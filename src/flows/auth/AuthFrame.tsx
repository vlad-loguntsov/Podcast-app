import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { signedOutLayerRef } from "@/shared/ui/screenTransition";

/**
 * Frame of the signed-out screens: the same phone column, background and
 * safe areas as AppScreen (D6), but no tab bar and no mini-player, because
 * there is nothing to navigate to or play before an account exists.
 *
 * The whole frame is the page layer of the screen transitions
 * (screenTransition.ts): pushes slide in from the right and Back slides
 * out, the Apple and Google prompts fade like a sheet, and signing in,
 * finishing sign-up or logging out cross-fades between this frame and the
 * app.
 */
export function AuthFrame({ children }: { children: ReactNode }) {
  return (
    <div
      ref={signedOutLayerRef}
      data-app-page
      className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background pt-(--safe-top) pb-[max(env(safe-area-inset-bottom),1.5rem)] text-foreground data-[screen-anim=push]:shadow-push"
    >
      {children}
      <Toaster
        position="bottom-center"
        offset={{ bottom: 32 }}
        mobileOffset={{ bottom: 32 }}
      />
    </div>
  );
}
