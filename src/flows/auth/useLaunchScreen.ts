import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import {
  LAUNCH_LIMIT_MS,
  LAUNCH_MS,
  LAUNCH_STILL_MS,
  playLaunch,
} from "./launchMotion";
import { preloadPictures } from "./launchPreload";

/**
 * Plays the launch animation while the first screens' pictures load, then moves on to
 * Welcome, where the mark and the name fly to their place in the header (a
 * view transition). It waits for the pictures, but not longer than
 * LAUNCH_LIMIT_MS; the rest load in the background. A tap skips ahead. Launch replaces itself, so Back never returns to it.
 */
export function useLaunchScreen(pictures: string[], later: string[]) {
  useDarkFirst();
  const navigate = useNavigate();
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const timers: number[] = [];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cancel = playLaunch(stage, still);
    let left = false;
    const leave = () => {
      if (left) return;
      left = true;
      void navigate({ to: "/welcome", replace: true, viewTransition: !still });
    };
    const played = new Promise<void>((resolve) => {
      timers.push(
        window.setTimeout(resolve, still ? LAUNCH_STILL_MS : LAUNCH_MS),
      );
    });
    timers.push(window.setTimeout(leave, LAUNCH_LIMIT_MS));
    const ready = preloadPictures(pictures);
    void ready.then(() => preloadPictures(later));
    void Promise.all([played, ready]).then(leave);
    window.addEventListener("pointerup", leave);
    return () => {
      left = true;
      for (const timer of timers) window.clearTimeout(timer);
      window.removeEventListener("pointerup", leave);
      cancel();
    };
  }, [navigate, pictures, later]);

  return { stageRef };
}
