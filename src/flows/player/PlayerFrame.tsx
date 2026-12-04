import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { playerFrameRef } from "./playerFrameRef";

/**
 * Frame of the full player and the queue: the phone column without the tab
 * bar or mini-player (the player is a full-screen sheet), the background
 * tinted by the blurred artwork, and one toaster.
 *
 * The backdrop (at least one screen tall) and the content are the parts the
 * mini-player morphs into: the card's tint becomes the backdrop, the content
 * fades in (miniPlayerMorph.ts).
 *
 * Screen transitions move the whole frame: Queue slides in from the right
 * and out on Back; the player itself fades in when it is opened without the
 * mini-player morph (a deck card, Play on an episode) and fades out on Back.
 */
export function PlayerFrame({
  backdrop,
  children,
}: {
  /** Artwork that tints the top of the screen. */
  backdrop?: string;
  children: ReactNode;
}) {
  return (
    <div
      ref={playerFrameRef}
      data-app-page
      data-player-frame
      className="relative isolate z-10 mx-auto data-[screen-anim=push]:shadow-push flex min-h-dvh w-full max-w-[430px] flex-col overflow-x-clip bg-background pt-(--safe-top) pb-[max(env(safe-area-inset-bottom),2rem)] text-foreground"
    >
      <div
        aria-hidden
        data-player-backdrop
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[max(680px,100dvh)] overflow-hidden bg-background"
      >
        {backdrop && (
          <div className="absolute inset-x-0 top-0 h-[680px] overflow-hidden">
            <img
              key={backdrop}
              src={backdrop}
              alt=""
              className="size-full scale-150 animate-in object-cover opacity-80 blur-3xl saturate-150 duration-700 fade-in"
            />
            <div className="absolute inset-0 bg-linear-to-b from-scrim via-scrim to-background" />
          </div>
        )}
      </div>
      <div data-player-content className="flex flex-1 flex-col">
        {children}
      </div>
      <Toaster
        theme="dark"
        position="bottom-center"
        offset={{ bottom: 32 }}
        mobileOffset={{ bottom: 32 }}
      />
    </div>
  );
}
