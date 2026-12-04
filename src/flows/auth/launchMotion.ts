// Motion of the launch screen: five points of silence swell into a roar of
// sound bars with the stadium behind them, then the bars close into the app
// mark (same proportions as public/brand/app-mark.svg) and the name appears.

/** Heights of the mark's bars; a bar is MARK_BAR wide, MARK_GAP apart. */
const MARK_HEIGHTS = [72, 56, 41, 26.6, 13.3];
const MARK_BAR = 13.3;
const MARK_GAP = 5.5;
/** Share of the screen each bar fills, beat by beat. */
const BEATS = [
  [0.34, 0.62, 0.86, 0.5, 0.28],
  [0.7, 0.4, 0.58, 0.92, 0.6],
  [0.46, 0.88, 0.66, 0.44, 0.8],
];
const BARS_MS = 2300;
/** When the bars start closing into the mark, as a share of BARS_MS. */
const CLOSE_AT = 0.66;
const SWELL = "cubic-bezier(0.45, 0, 0.2, 1)";
const SETTLE = "cubic-bezier(0.7, 0, 0.1, 1)";

/** The shortest the launch lasts; then Welcome, once the pictures are in. */
export const LAUNCH_MS = 3200;
/** The longest it waits for them. */
export const LAUNCH_LIMIT_MS = 9000;
export const LAUNCH_STILL_MS = 1200;

const centre = (i: number, pitch: number) =>
  `translate(-50%, -50%) translateX(${(i - 2) * pitch}px)`;

/** Plays the launch inside `stage`; returns a function that cancels it. */
export function playLaunch(stage: HTMLElement, still: boolean) {
  const { width, height } = stage.getBoundingClientRect();
  const part = (name: string) =>
    stage.querySelector<HTMLElement>(`[data-launch="${name}"]`);
  const bars = [...stage.querySelectorAll<HTMLElement>("[data-launch-bar]")];
  const pitch = width / bars.length;
  const full = { width: `${pitch - 6}px` };
  const animations: (Animation | undefined)[] = [];

  bars.forEach((bar, i) => {
    const mark = {
      width: `${MARK_BAR}px`,
      height: `${MARK_HEIGHTS[i]}px`,
      transform: centre(i, MARK_BAR + MARK_GAP),
    };
    const at = centre(i, pitch);
    // The sound starts in the middle and spreads to the edges.
    const lag = Math.abs(i - 2) * 0.025;
    animations.push(
      bar.animate(
        still
          ? [mark, mark]
          : [
              {
                width: "0px",
                height: "0px",
                transform: at,
                easing: "ease-out",
              },
              {
                width: "10px",
                height: "10px",
                transform: at,
                offset: 0.08 + lag,
                easing: SWELL,
              },
              ...BEATS.map((beat, beatIndex) => ({
                ...full,
                height: `${height * beat[i]}px`,
                transform: at,
                offset: 0.24 + beatIndex * 0.11 + lag,
                easing: SWELL,
              })),
              {
                width: `${pitch + 1}px`,
                height: `${height + pitch * 2}px`,
                transform: at,
                offset: CLOSE_AT - 0.06 + lag / 2,
                easing: SETTLE,
              },
              mark,
            ],
        { duration: still ? 1 : BARS_MS, fill: "both" },
      ),
    );
  });

  // Still loading after that: the mark keeps playing, like a quiet equaliser.
  if (!still)
    bars.forEach((bar, i) =>
      animations.push(
        bar.animate([{ scale: "1 1" }, { scale: "1 0.6" }], {
          delay: LAUNCH_MS + i * 110,
          duration: 480,
          direction: "alternate",
          iterations: Infinity,
          easing: "ease-in-out",
        }),
      ),
    );

  const closing = BARS_MS * CLOSE_AT;
  animations.push(
    part("artwork")?.animate(
      [{ transform: "scale(1.25)" }, { transform: "scale(1)" }],
      { duration: BARS_MS, easing: "ease-out", fill: "both" },
    ),
    part("light")?.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: still ? 0 : closing + 120,
      duration: still ? 1 : 420,
      easing: "ease-in",
      fill: "both",
    }),
    part("name")?.animate(
      [
        { opacity: 0, transform: "translateY(16px)", filter: "blur(8px)" },
        { opacity: 1, transform: "none", filter: "blur(0px)" },
      ],
      {
        delay: still ? 0 : BARS_MS - 180,
        duration: still ? 1 : 520,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        fill: "both",
      },
    ),
  );
  return () => animations.forEach((animation) => animation?.cancel());
}
