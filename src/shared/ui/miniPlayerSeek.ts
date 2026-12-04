// Drag to seek on the mini-player (PO, T-032). A horizontal drag along the
// card moves the listening position; vertical drags stay page scrolls and a
// short tap stays a tap (opens the player).
//
// - The first movement past a few pixels decides: mostly sideways = seek,
//   mostly up or down = let it go (the card has touch-action: pan-y, so the
//   browser scrolls the page and cancels the pointer).
// - Relative drag: the end of the line moves as far as the finger does, from
//   where it was. Starting a drag never jumps the position.
// - While dragging the card brightens a little, the line gets thicker and the
//   show name gives way to "12:40 / 24:00". All of it is DOM-only (CSS
//   variable and text), so no React render per pointer move.
// - Release commits: a `MINI_SEEK_EVENT` on window with the new progress
//   (0–100). useMiniPlayback listens and moves the simulated position; the
//   screens need no new prop. A developer replaces the event with the real
//   playback store. The click that ends a drag is swallowed.
//
// `miniPlayerSeekRef` is a React 19 ref callback (returns its cleanup), so
// the shared component needs no hook for it.

/** Window event with `detail: { progress }` when a seek drag is released. */
export const MINI_SEEK_EVENT = "miniplayer:seek";

export type MiniSeekDetail = { progress: number };

/** Movement (px) before a press counts as a drag. */
const SLOP = 8;

const clamp = (value: number) => Math.min(100, Math.max(0, value));

function clock(seconds: number) {
  const total = Math.max(0, Math.round(seconds));
  const hourCount = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = String(total % 60).padStart(2, "0");
  return hourCount
    ? `${hourCount}:${String(minutes).padStart(2, "0")}:${rest}`
    : `${minutes}:${rest}`;
}

/**
 * "12:40 / 24:00". Always a time, never a percent (PO, T-036): every caller
 * passes the duration. If it is truly unknown, nothing can be timed from a
 * progress share, so the readout stays empty and the show name stays.
 */
function readout(progress: number, duration: number) {
  return duration > 0
    ? `${clock((progress / 100) * duration)} / ${clock(duration)}`
    : "";
}

/** Ref callback on the mini-player card. */
export function miniPlayerSeekRef(card: HTMLElement | null) {
  if (!card) return;
  let start: {
    x: number;
    y: number;
    id: number;
    progress: number;
    width: number;
  } | null = null;
  let seeking = false;
  let value = 0;
  let swallowClick = false;

  const show = (progress: number) => {
    value = progress;
    card.style.setProperty("--seek", String(progress / 100));
    const label = card.querySelector<HTMLElement>("[data-mini-readout]");
    if (label)
      label.textContent = readout(progress, Number(card.dataset.duration) || 0);
  };

  const end = () => {
    start = null;
    seeking = false;
    delete card.dataset.seeking;
  };

  const onPointerDown = (event: PointerEvent) => {
    swallowClick = false;
    if (event.button !== 0 || !event.isPrimary) return;
    // Play/Pause keeps its own tap.
    if ((event.target as Element).closest("button")) return;
    const line = card.querySelector<HTMLElement>("[data-mini-line]");
    start = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
      progress: clamp(Number(card.dataset.progress) || 0),
      width: line?.getBoundingClientRect().width || card.clientWidth,
    };
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!seeking) {
      if (Math.abs(dx) < SLOP && Math.abs(dy) < SLOP) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        start = null;
        return;
      }
      seeking = true;
      card.setPointerCapture(event.pointerId);
      card.dataset.seeking = "true";
    }
    event.preventDefault();
    show(clamp(start.progress + (dx / start.width) * 100));
  };

  const onPointerUp = (event: PointerEvent) => {
    if (!start || event.pointerId !== start.id) return;
    if (seeking) {
      swallowClick = true;
      window.dispatchEvent(
        new CustomEvent<MiniSeekDetail>(MINI_SEEK_EVENT, {
          detail: { progress: value },
        }),
      );
    }
    end();
  };

  const onClick = (event: MouseEvent) => {
    if (!swallowClick) return;
    swallowClick = false;
    event.preventDefault();
    event.stopPropagation();
  };

  card.addEventListener("pointerdown", onPointerDown);
  card.addEventListener("pointermove", onPointerMove);
  card.addEventListener("pointerup", onPointerUp);
  card.addEventListener("pointercancel", end);
  card.addEventListener("click", onClick, { capture: true });
  return () => {
    card.removeEventListener("pointerdown", onPointerDown);
    card.removeEventListener("pointermove", onPointerMove);
    card.removeEventListener("pointerup", onPointerUp);
    card.removeEventListener("pointercancel", end);
    card.removeEventListener("click", onClick, { capture: true });
  };
}
