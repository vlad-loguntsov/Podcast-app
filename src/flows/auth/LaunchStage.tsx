/**
 * @custom Launch animation: sound bars over the stadium that close into the app mark; shadcn has no launch or motion component.
 * @approved Vlad Loguntsov 2026-12-04
 */
import type { Ref } from "react";
import { Heading } from "@/shared/ui/typography";

/**
 * The launch picture. The bars are white on the background colour and
 * multiplied with the artwork, so the artwork shows only through them.
 * launchMotion.ts moves the parts marked with data-launch.
 */
export function LaunchStage({
  appName,
  artwork,
  stageRef,
}: {
  appName: string;
  /** Seen through the sound bars; null leaves the bars white. */
  artwork: string | null;
  stageRef: Ref<HTMLDivElement>;
}) {
  return (
    <div ref={stageRef} className="absolute inset-0 overflow-hidden">
      {artwork && (
        <img
          src={artwork}
          alt=""
          data-launch="artwork"
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <div
        aria-hidden
        data-launch="light"
        className="absolute inset-0 bg-primary"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-background mix-blend-multiply"
      >
        <div className="absolute top-[calc(50%-2.5rem)] left-1/2 h-[72px] w-[88.5px] -translate-1/2 [view-transition-name:app-mark]">
          <span
            data-launch-bar
            className="absolute top-1/2 left-1/2 rounded-full bg-primary"
          />
          <span
            data-launch-bar
            className="absolute top-1/2 left-1/2 rounded-full bg-primary"
          />
          <span
            data-launch-bar
            className="absolute top-1/2 left-1/2 rounded-full bg-primary"
          />
          <span
            data-launch-bar
            className="absolute top-1/2 left-1/2 rounded-full bg-primary"
          />
          <span
            data-launch-bar
            className="absolute top-1/2 left-1/2 rounded-full bg-primary"
          />
        </div>
      </div>
      <div className="absolute inset-x-0 top-[calc(50%+1.5rem)] flex justify-center">
        <Heading
          level={1}
          data-launch="name"
          className="opacity-0 [view-transition-name:app-name]"
        >
          {appName}
        </Heading>
      </div>
    </div>
  );
}
