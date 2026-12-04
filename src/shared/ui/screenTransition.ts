// Screen transitions (D6), driven from the page layer of each frame without
// touching the router. Three frames take part: AppScreen's page layer, the
// player frame (full player and Queue) and the signed-out frame (AuthFrame).
//
// - The direction comes from the history index TanStack keeps in
//   `window.history.state.__TSR_index`: a higher index is a push, a lower one
//   is Back (chevron, browser Back, edge swipe), the same one is a replace.
// - Tab roots cross-fade instead of sliding: a push onto a tab root (tab bar,
//   "See all" to Shorts) and Back between two tab roots.
// - Pages that open and close like a sheet (the full player, the Apple and
//   Google prompts) cross-fade when they open and when they close; a page
//   pushed from them (Queue) and Back to them slide as usual.
// - Moving between the signed-out frame and the app (signing in, finishing
//   sign-up, logging out) cross-fades.
// - When a page layer unmounts, a clone of it stays on screen as a snapshot
//   for the length of the animation: pushed pages slide in over it (it moves
//   a little left and dims), on Back it slides out to the right over the page
//   below. In AppScreen only the page layer moves (the tab bar and
//   mini-player stay put); the player and signed-out frames move whole.
//   A video in the snapshot becomes a still of its current frame, so a
//   background video doesn't flash.
// - Interruptible: a new navigation ends the running one at once.
// - Off under prefers-reduced-motion, on first load, after a navigation
//   the browser already animated (iOS edge swipe in Safari: popstate reports
//   `hasUAVisualTransition`; where it doesn't, a touch that started at the
//   screen edge and never became a tap counts as the swipe), and while the
//   mini-player morph runs (miniPlayerMorph.ts owns that motion).
//
// The layer refs are React 19 ref callbacks (they return their cleanup), so
// shared UI needs no hook.

type Kind = "push" | "pop" | "fade" | "none";
type Frame = "app" | "signed-out";

type Pinned = { copy: HTMLElement; rect: DOMRect };

export type Snapshot = {
  node: HTMLElement;
  clone: HTMLElement;
  rect: DOMRect;
  /** Sticky and fixed bars, re-placed where they were on screen. */
  pinned: Pinned[];
};

const TAB_ROOTS = new Set([
  "/home",
  "/browse",
  "/shorts",
  "/library",
  "/settings",
]);
/** Pages that open and close like a sheet: they cross-fade (see above). */
const SHEET_PAGES = new Set(["/player", "/welcome/apple", "/welcome/google"]);
const SLIDE_MS = 300;
const FADE_MS = 220;
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
/** How far the page below moves while the top page slides (parallax). */
const UNDER_SHIFT = "-28%";
/** Opacity of the scrim over the page below (the scrim token is 60%). */
const DIM = 0.6;

let lastIndex: number | null = null;
let lastPath = "";
let lastFrame: Frame | null = null;
let morphAt = 0;
let pending: Snapshot | null = null;
let running: (() => void) | null = null;
let uaAnimated = false;
let edgeTouchAt = 0;

if (typeof window !== "undefined") {
  window.addEventListener(
    "touchstart",
    (event) => {
      const touchX = event.touches[0]?.clientX ?? window.innerWidth / 2;
      edgeTouchAt =
        touchX < 24 || touchX > window.innerWidth - 24 ? performance.now() : 0;
    },
    { capture: true, passive: true },
  );
  // A tap (Back chevron at the left edge) is not a swipe.
  window.addEventListener("click", () => (edgeTouchAt = 0), { capture: true });
  window.addEventListener("popstate", (event) => {
    const fromBrowser = (
      event as PopStateEvent & { hasUAVisualTransition?: boolean }
    ).hasUAVisualTransition;
    uaAnimated =
      Boolean(fromBrowser) ||
      (edgeTouchAt > 0 && performance.now() - edgeTouchAt < 1500);
    edgeTouchAt = 0;
  });
}

const clean = (path: string) => path.replace(/\/$/, "") || "/";
const isTabRoot = (path: string) => TAB_ROOTS.has(clean(path));
const isSheetPage = (path: string) => SHEET_PAGES.has(clean(path));

/**
 * The next navigation is animated by the mini-player morph
 * (miniPlayerMorph.ts): no slide or fade plays with it.
 */
export function skipNextTransition() {
  morphAt = performance.now();
}

function morphing() {
  const flagged = morphAt > 0 && performance.now() - morphAt < 1500;
  morphAt = 0;
  return flagged || Boolean(document.documentElement.dataset.morph);
}

function readIndex(): number | null {
  const index = (window.history.state as { __TSR_index?: unknown } | null)
    ?.__TSR_index;
  return typeof index === "number" ? index : null;
}

function navigationKind(frame: Frame): Kind {
  const index = readIndex();
  const path = window.location.pathname;
  const previousIndex = lastIndex;
  const previousPath = lastPath;
  const previousFrame = lastFrame;
  lastIndex = index;
  lastPath = path;
  lastFrame = frame;
  const skip = uaAnimated;
  uaAnimated = false;
  if (morphing() || skip || index === null || previousIndex === null)
    return "none";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return "none";
  if (frame !== previousFrame) return "fade";
  if (index > previousIndex)
    return isTabRoot(path) || isSheetPage(path) ? "fade" : "push";
  if (index < previousIndex)
    return (isTabRoot(path) && isTabRoot(previousPath)) ||
      isSheetPage(previousPath)
      ? "fade"
      : "pop";
  return "none";
}

/** A still of the video's current frame, styled like the video. */
function stillOf(video: HTMLVideoElement) {
  if (video.readyState < 2 || !video.videoWidth) return null;
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.className = video.className;
  try {
    canvas.getContext("2d")?.drawImage(video, 0, 0);
  } catch {
    return null;
  }
  return canvas;
}

/** A detached copy of `node` as it is on screen now (see mountSnapshot). */
export function snapshotOf(node: HTMLElement): Snapshot {
  const rect = node.getBoundingClientRect();
  const clone = node.cloneNode(true) as HTMLElement;
  // Left mid-transition (an interrupted push): the copy is a still page.
  delete clone.dataset.screenAnim;
  clone.querySelectorAll("audio").forEach((media) => media.remove());
  const videos = [...node.querySelectorAll("video")];
  clone.querySelectorAll("video").forEach((video, i) => {
    const still = videos[i] && stillOf(videos[i]);
    if (still) {
      video.replaceWith(still);
      return;
    }
    video.muted = true;
    video.removeAttribute("autoplay");
  });
  // Sticky and fixed bars would lose their place in the clone: remember
  // where they are on screen now (outermost ones only).
  const selector = '[class*="sticky"], [class*="fixed"]';
  const live = [...node.querySelectorAll<HTMLElement>(selector)];
  const copies = [...clone.querySelectorAll<HTMLElement>(selector)];
  const pinned: Pinned[] = [];
  const pinnedLive: HTMLElement[] = [];
  live.forEach((element, i) => {
    const position = getComputedStyle(element).position;
    if (position !== "sticky" && position !== "fixed") return;
    if (pinnedLive.some((outer) => outer.contains(element))) return;
    pinnedLive.push(element);
    pinned.push({ copy: copies[i], rect: element.getBoundingClientRect() });
  });
  return { node, clone, rect, pinned };
}

function takeSnapshot(node: HTMLElement) {
  pending = snapshotOf(node);
  // Unused by the next screen in this commit (no transition, or a morph
  // that didn't claim it): drop it.
  queueMicrotask(() => {
    if (pending?.node === node) pending = null;
  });
}

/**
 * The page that just left, if the screen mounting in this same commit wants
 * it (the full player's entry morph, miniPlayerMorph.ts). Claiming it means
 * no slide plays with it.
 */
export function claimSnapshot() {
  const snapshot = pending;
  pending = null;
  return snapshot;
}

/** Fixed, viewport-sized layer showing the old page as it was on screen. */
export function mountSnapshot(snapshot: Snapshot, zIndex: number) {
  const { rect, clone } = snapshot;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.inert = true;
  Object.assign(layer.style, {
    position: "fixed",
    top: "0",
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    height: "100%",
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: String(zIndex),
    background: "var(--background)",
  });
  Object.assign(clone.style, {
    position: "absolute",
    top: `${rect.top}px`,
    left: "0",
    width: `${rect.width}px`,
    transform: "none",
  });
  layer.append(clone);
  snapshot.pinned.forEach(({ copy, rect: bar }) => {
    const floating = copy.cloneNode(true) as HTMLElement;
    copy.style.visibility = "hidden";
    Object.assign(floating.style, {
      position: "absolute",
      inset: "auto",
      top: `${bar.top}px`,
      left: `${bar.left - rect.left}px`,
      width: `${bar.width}px`,
      height: `${bar.height}px`,
      margin: "0",
      transform: "none",
    });
    layer.append(floating);
  });
  document.body.append(layer);
  return layer;
}

function dimLayer(zIndex: number) {
  const dim = document.createElement("div");
  Object.assign(dim.style, {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    zIndex: String(zIndex),
    background: "var(--scrim)",
  });
  document.body.append(dim);
  return dim;
}

function play(
  kind: Exclude<Kind, "none">,
  node: HTMLElement,
  snapshot: Snapshot,
) {
  running?.();
  const timing: KeyframeAnimationOptions = {
    duration: kind === "fade" ? FADE_MS : SLIDE_MS,
    easing: kind === "fade" ? "ease-out" : EASE,
  };
  const added: HTMLElement[] = [];
  const animations: Animation[] = [];
  node.dataset.screenAnim = kind;

  if (kind === "fade") {
    const layer = mountSnapshot(snapshot, 20);
    added.push(layer);
    animations.push(layer.animate([{ opacity: 1 }, { opacity: 0 }], timing));
  } else if (kind === "push") {
    // Old page under (z 5), its dim, the new page on top (page layer z 10).
    const layer = mountSnapshot(snapshot, 5);
    const dim = dimLayer(6);
    added.push(layer, dim);
    animations.push(
      layer.animate(
        [
          { transform: "translateX(0)" },
          { transform: `translateX(${UNDER_SHIFT})` },
        ],
        timing,
      ),
      dim.animate([{ opacity: 0 }, { opacity: DIM }], timing),
      node.animate(
        [{ transform: "translateX(100%)" }, { transform: "translateX(0)" }],
        timing,
      ),
    );
  } else {
    // Back: the page below (z 10) comes from the left under a fading dim,
    // the old page (z 20) slides out to the right.
    const dim = dimLayer(15);
    const layer = mountSnapshot(snapshot, 20);
    added.push(dim, layer);
    animations.push(
      node.animate(
        [
          { transform: `translateX(${UNDER_SHIFT})` },
          { transform: "translateX(0)" },
        ],
        timing,
      ),
      dim.animate([{ opacity: DIM }, { opacity: 0 }], timing),
      layer.animate(
        [{ transform: "translateX(0)" }, { transform: "translateX(100%)" }],
        timing,
      ),
    );
  }

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    animations.forEach((animation) => animation.cancel());
    added.forEach((element) => element.remove());
    delete node.dataset.screenAnim;
    if (running === finish) running = null;
  };
  running = finish;
  void Promise.all(animations.map((animation) => animation.finished))
    .then(finish)
    .catch(finish);
}

function layerRef(frame: Frame) {
  return (node: HTMLElement | null) => {
    if (!node) return;
    if (pending?.node === node) {
      // StrictMode replays ref callbacks on the same node: not a navigation.
      pending = null;
    } else {
      const kind = navigationKind(frame);
      // Left unclaimed when nothing plays: the player's entry morph may
      // still want it (claimSnapshot); it is dropped after this commit.
      if (pending && kind !== "none") {
        const snapshot = pending;
        pending = null;
        play(kind, node, snapshot);
      }
    }
    return () => takeSnapshot(node);
  };
}

/**
 * Ref callback for the page layer of a logged-in frame (AppScreen, the
 * player frame): plays the transition when it attaches and leaves a
 * snapshot behind when it detaches. The layer needs z-10 and a background.
 */
export const pageLayerRef = layerRef("app");

/** The same for the signed-out frame (AuthFrame), which moves whole. */
export const signedOutLayerRef = layerRef("signed-out");
