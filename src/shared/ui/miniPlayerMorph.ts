// The mini-player ⇄ full player morph (PO, T-032), done without the router:
//
// - Open: the card grows into the player. Its tinted fill becomes the player
//   backdrop, the artwork flies from the card to the player's artwork spot,
//   the card's text and button fade out, the player's content fades in.
// - Close (down chevron, swipe down): the same in reverse, back into the
//   mini-player of the page below. A page without one (Home) gets the player
//   fading out over it.
// - View Transitions API where supported: `data-morph` on <html> names the
//   shared parts (card ⇄ backdrop, artwork ⇄ artwork) only for the length of
//   the morph, so nothing carries a view-transition-name at rest. Elsewhere
//   a FLIP fallback with the same geometry (clip-path on the frame, a
//   flying copy of the artwork, a tint layer that fades).
// - 350 ms on the app's sheet curve. Reduced motion: a plain 200 ms fade.
//
// Markers it reads: data-mini-player / -artwork / -meta / -toggle / -line on
// the card, data-player-frame / -backdrop / -content / -artwork in the
// player (PlayerFrame, PlayerArtwork).

import {
  claimSnapshot,
  mountSnapshot,
  skipNextTransition,
  snapshotOf,
} from "./screenTransition";

const MORPH_MS = 350;
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
const CARD_RADIUS = 12;

const SHARED = 'html:is([data-morph="open"], [data-morph="close"])';
// Opening from another card (a team mix plate, T-036) names that card and
// its artwork instead of the mini-player's parts, so no name is used twice.
const MINI = `${SHARED}:not([data-morph-source])`;
const SOURCE = `${SHARED}[data-morph-source]`;
const STYLE = `
${MINI} [data-mini-player], ${SOURCE} [data-morph-card], ${SHARED} [data-player-backdrop] { view-transition-name: now-card; }
${MINI} [data-mini-artwork], ${SOURCE} [data-morph-artwork], ${SHARED} [data-player-artwork] { view-transition-name: now-artwork; }
${MINI} [data-mini-meta] { view-transition-name: now-meta; }
${MINI} [data-mini-toggle] { view-transition-name: now-toggle; }
${MINI} [data-mini-line] { view-transition-name: now-line; }
${SHARED} [data-player-content] { view-transition-name: now-player; }
html[data-morph] [data-player-artwork], html[data-morph] [data-player-backdrop] img { animation: none !important; }
${SHARED}::view-transition-group(*) { animation-duration: ${MORPH_MS}ms; animation-timing-function: ${EASE}; }
${SHARED}::view-transition-old(now-card), ${SHARED}::view-transition-new(now-card) { height: 100%; object-fit: fill; }
html[data-morph="open"]::view-transition-old(root) { animation: none; }
html[data-morph="open"]::view-transition-new(root) { animation: none; opacity: 0; }
html[data-morph="close"]::view-transition-old(root) { animation: none; opacity: 0; }
html[data-morph="close"]::view-transition-new(root) { animation: none; }
${SHARED}::view-transition-old(now-meta), ${SHARED}::view-transition-old(now-toggle), ${SHARED}::view-transition-old(now-line) { animation: now-morph-out 120ms ease-out both; }
${SHARED}::view-transition-new(now-meta), ${SHARED}::view-transition-new(now-toggle), ${SHARED}::view-transition-new(now-line) { animation: now-morph-in 160ms ease-out ${MORPH_MS - 160}ms both; }
html[data-morph="open"]::view-transition-new(now-player) { animation: now-morph-in 220ms ease-out 130ms both; }
html[data-morph="close"]::view-transition-old(now-player) { animation: now-morph-out 140ms ease-out both; }
html[data-morph="fade"]::view-transition-old(root), html[data-morph="fade"]::view-transition-new(root) { animation-duration: 200ms; }
@keyframes now-morph-in { from { opacity: 0; } }
@keyframes now-morph-out { to { opacity: 0; } }
`;

let styled = false;
let active: ViewTransition | null = null;

type OpenFrom = {
  card: DOMRect;
  artwork: DOMRect | null;
  src: string;
  tint: string;
  at: number;
};
let pendingOpen: OpenFrom | null = null;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canViewTransition = () =>
  typeof document.startViewTransition === "function";
const playerShown = () =>
  Boolean(document.querySelector("[data-player-content]"));

function addStyle() {
  if (styled) return;
  styled = true;
  const style = document.createElement("style");
  style.dataset.miniMorph = "";
  style.textContent = STYLE;
  document.head.append(style);
}

/**
 * Resolves once `test` passes (or after `timeout`), polling with timers:
 * animation frames don't run while a view transition holds rendering.
 */
function waitFor(test: () => boolean, timeout = 800) {
  return new Promise<void>((resolve) => {
    const started = performance.now();
    const tick = () => {
      if (test() || performance.now() - started > timeout)
        window.setTimeout(resolve, 0);
      else window.setTimeout(tick, 16);
    };
    tick();
  });
}

function runViewTransition(
  kind: "open" | "close" | "fade",
  update: () => void,
  ready: () => boolean,
  fromSource = false,
) {
  addStyle();
  active?.skipTransition();
  const root = document.documentElement;
  root.dataset.morph = kind;
  if (fromSource) root.dataset.morphSource = "";
  else delete root.dataset.morphSource;
  const transition = document.startViewTransition(async () => {
    update();
    await waitFor(ready);
  });
  active = transition;
  transition.ready.catch(() => undefined);
  const done = () => {
    if (active !== transition) return;
    active = null;
    delete root.dataset.morph;
    delete root.dataset.morphSource;
  };
  transition.finished.then(done, done);
}

/** The card's artwork tint as a CSS background (miniPlayerTint.ts). */
function tintOf(card: HTMLElement) {
  const style = getComputedStyle(card);
  const from = style.getPropertyValue("--mini-from").trim();
  const to = style.getPropertyValue("--mini-to").trim();
  return from && to ? `linear-gradient(to right, ${from}, ${to})` : "";
}

/** clip-path that shows only `rect` of an element whose box is `box`. */
function insetTo(rect: DOMRect, box: DOMRect, radius: number) {
  return `inset(${rect.top - box.top}px ${box.right - rect.right}px ${
    box.bottom - rect.bottom
  }px ${rect.left - box.left}px round ${radius}px)`;
}
const FULL = "inset(0px 0px 0px 0px round 0px)";

function fixedLayer(box: DOMRect, zIndex: number) {
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, {
    position: "fixed",
    top: "0",
    left: `${box.left}px`,
    width: `${box.width}px`,
    height: "100%",
    pointerEvents: "none",
    zIndex: String(zIndex),
  });
  document.body.append(layer);
  return layer;
}

function flyingArtwork(
  src: string,
  from: DOMRect,
  to: DOMRect,
  zIndex: number,
) {
  const image = document.createElement("img");
  image.src = src;
  image.alt = "";
  Object.assign(image.style, {
    position: "fixed",
    objectFit: "cover",
    pointerEvents: "none",
    zIndex: String(zIndex),
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
  });
  document.body.append(image);
  const frame = (rect: DOMRect, radius: number) => ({
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    borderRadius: `${radius}px`,
  });
  const small = from.width < to.width;
  const animation = image.animate(
    [frame(from, small ? 4 : CARD_RADIUS), frame(to, small ? CARD_RADIUS : 4)],
    { duration: MORPH_MS, easing: EASE, fill: "forwards" },
  );
  return { image, animation };
}

function settle(animations: Animation[], cleanup: () => void) {
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    cleanup();
  };
  void Promise.all(animations.map((animation) => animation.finished))
    .then(finish)
    .catch(finish);
}

/**
 * Tap on the mini-player: run `go` (navigate to /player) inside the morph.
 * Without View Transitions the card is measured now and the player plays
 * the fallback when it mounts (playerMorphRef).
 */
function expandToPlayer(card: HTMLElement, go: () => void, fromSource = false) {
  // The morph is this navigation's motion: no page fade on top of it.
  skipNextTransition();
  if (canViewTransition()) {
    runViewTransition(
      reducedMotion() ? "fade" : "open",
      go,
      playerShown,
      fromSource,
    );
    return;
  }
  if (!reducedMotion()) {
    const artwork = card.querySelector<HTMLImageElement>(
      "[data-mini-artwork], [data-morph-artwork]",
    );
    pendingOpen = {
      card: card.getBoundingClientRect(),
      artwork: artwork?.getBoundingClientRect() ?? null,
      src: artwork?.currentSrc || artwork?.src || "",
      tint: tintOf(card),
      at: performance.now(),
    };
  }
  go();
}

/**
 * Open the player from another card with the same morph (T-036: the team
 * mix plate). Mark the card `data-morph-card` and its cover
 * `data-morph-artwork`; `go` navigates to /player. The card's tint, if any,
 * comes from `--mini-from` / `--mini-to`, else the neutral chrome fill.
 */
export function expandCardToPlayer(card: HTMLElement, go: () => void) {
  expandToPlayer(card, go, true);
}

/**
 * Ref callback on the mini-player's link (shared UI has no hooks, so no
 * useNavigate): a plain tap is held back, the morph starts, and inside it
 * the same click is replayed for the router's Link to handle. Modified
 * clicks (new tab) keep the link's own behaviour. A click that ends a seek
 * drag never gets here (miniPlayerSeek.ts swallows it).
 */
export function miniPlayerLinkRef(link: HTMLAnchorElement | null) {
  if (!link) return;
  let replaying = false;
  const onClick = (event: MouseEvent) => {
    if (replaying) {
      replaying = false;
      return;
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const card = link.closest<HTMLElement>("[data-mini-player]");
    if (!card) return;
    event.preventDefault();
    event.stopPropagation();
    // Replayed after this click has finished: a link ignores click() while
    // its own click is still being dispatched.
    const replay = () => {
      replaying = true;
      link.click();
      replaying = false;
    };
    expandToPlayer(card, () => window.setTimeout(replay, 0));
  };
  link.addEventListener("click", onClick);
  return () => link.removeEventListener("click", onClick);
}

/** Fallback open, once the player has laid out. */
function openFallback(
  frame: HTMLElement,
  from: OpenFrom,
  under: HTMLElement | null,
) {
  frame.style.visibility = "";
  frame.style.zIndex = "10";
  const box = frame.getBoundingClientRect();
  const timing = { duration: MORPH_MS, easing: EASE };
  const view = new DOMRect(box.left, 0, box.width, window.innerHeight);
  const tint = fixedLayer(view, 20);
  tint.style.background = from.tint || "var(--color-chrome)";
  const target = frame.querySelector<HTMLElement>("[data-player-artwork]");
  const animations = [
    frame.animate(
      [{ clipPath: insetTo(from.card, box, CARD_RADIUS) }, { clipPath: FULL }],
      timing,
    ),
    tint.animate(
      [
        { clipPath: insetTo(from.card, view, CARD_RADIUS), opacity: 1 },
        { opacity: 0.85, offset: 0.4 },
        { clipPath: FULL, opacity: 0 },
      ],
      { ...timing, fill: "forwards" },
    ),
  ];
  const added: HTMLElement[] = [tint];
  if (under) added.push(under);
  if (target && from.artwork && from.src) {
    const flight = flyingArtwork(
      from.src,
      from.artwork,
      target.getBoundingClientRect(),
      30,
    );
    target.style.visibility = "hidden";
    added.push(flight.image);
    animations.push(flight.animation);
  }
  settle(animations, () => {
    added.forEach((element) => element.remove());
    frame.style.zIndex = "";
    if (target) target.style.visibility = "";
  });
}

/**
 * Ref callback on the player frame: plays the fallback open when a tap on
 * the mini-player just led here (no View Transitions).
 */
export function playerMorphRef(frame: HTMLElement | null) {
  if (!frame) return;
  const from = pendingOpen;
  pendingOpen = null;
  if (!from || performance.now() - from.at > 1500) return;
  // The page that just left stays underneath while the card grows.
  const snapshot = claimSnapshot();
  const under = snapshot ? mountSnapshot(snapshot, 5) : null;
  frame.style.visibility = "hidden";
  // Next frame, once laid out (a timer too: hidden pages get no frames).
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    openFallback(frame, from, under);
  };
  window.requestAnimationFrame(start);
  window.setTimeout(start, 100);
}

/** Fallback close: a copy of the player shrinks into the new mini-player. */
async function closeFallback(leave: () => void) {
  const frame = document.querySelector<HTMLElement>("[data-player-frame]");
  if (!frame) {
    leave();
    return;
  }
  const artwork = frame.querySelector<HTMLImageElement>(
    "[data-player-artwork]",
  );
  const artworkRect = artwork?.getBoundingClientRect();
  const src = artwork?.currentSrc || artwork?.src || "";
  const layer = mountSnapshot(snapshotOf(frame), 50);
  layer
    .querySelector<HTMLElement>("[data-player-artwork]")
    ?.style.setProperty("visibility", "hidden");
  leave();
  await waitFor(
    () =>
      !playerShown() && Boolean(document.querySelector("[data-mini-player]")),
    600,
  );
  const card = document.querySelector<HTMLElement>("[data-mini-player]");
  if (!card) {
    settle(
      [layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 })],
      () => layer.remove(),
    );
    return;
  }
  const box = layer.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const timing = {
    duration: MORPH_MS,
    easing: EASE,
    fill: "forwards" as const,
  };
  const tint = fixedLayer(box, 51);
  tint.style.background = tintOf(card) || "var(--color-chrome)";
  card.style.opacity = "0";
  const animations = [
    layer.animate(
      [{ clipPath: FULL }, { clipPath: insetTo(cardRect, box, CARD_RADIUS) }],
      timing,
    ),
    tint.animate(
      [
        { clipPath: FULL, opacity: 0 },
        { opacity: 0.85, offset: 0.6 },
        { clipPath: insetTo(cardRect, box, CARD_RADIUS), opacity: 1 },
      ],
      timing,
    ),
  ];
  const added: HTMLElement[] = [layer, tint];
  const miniArtwork = card.querySelector<HTMLElement>("[data-mini-artwork]");
  if (artworkRect && miniArtwork && src) {
    const flight = flyingArtwork(
      src,
      artworkRect,
      miniArtwork.getBoundingClientRect(),
      52,
    );
    added.push(flight.image);
    animations.push(flight.animation);
  }
  settle(animations, () => {
    added.forEach((element) => element.remove());
    card.style.opacity = "";
  });
}

/**
 * Down chevron or swipe down in the player: run `leave` (Back) inside the
 * reverse morph.
 */
export function collapseToMini(leave: () => void) {
  if (!playerShown()) {
    leave();
    return;
  }
  skipNextTransition();
  if (canViewTransition()) {
    // The card shrinks from the backdrop at the top of the player.
    if (!reducedMotion()) window.scrollTo({ top: 0, behavior: "instant" });
    runViewTransition(
      reducedMotion() ? "fade" : "close",
      leave,
      () => !playerShown(),
    );
    return;
  }
  if (reducedMotion()) leave();
  else void closeFallback(leave);
}
