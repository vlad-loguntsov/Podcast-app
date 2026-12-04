import type { MouseEvent, PointerEvent } from "react";

/** How long a press must last before it counts as a long press. */
export const LONG_PRESS_MS = 450;
/** A finger that moves further than this is scrolling, not pressing. */
const MOVE_TOLERANCE = 8;

type Press = { timer: number; x: number; y: number; fired: boolean };

// One press per element, kept outside React: rows re-render every second
// while something plays, and a press must survive that.
const presses = new WeakMap<Element, Press>();

/** Handlers a row spreads on its root element. */
export type LongPressHandlers = {
  onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLElement>) => void;
  onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
  onPointerCancel: (event: PointerEvent<HTMLElement>) => void;
  onClickCapture: (event: MouseEvent<HTMLElement>) => void;
  onContextMenu: (event: MouseEvent<HTMLElement>) => void;
};

const cancel = (element: HTMLElement) => {
  const press = presses.get(element);
  if (press) window.clearTimeout(press.timer);
  if (!press?.fired) presses.delete(element);
  delete element.dataset.press;
};

/**
 * Long press on a row (PO 2026-12-03): holding it for 450 ms runs
 * `onLongPress` (the episode actions sheet, the same as ⋯). While the finger
 * is down the row shows its press highlight (`data-press="holding"`); moving
 * more than 8px (a scroll) or lifting early cancels it, so a normal tap still
 * opens or plays. The click that follows a long press is swallowed, and the
 * browser's own long-press menu is suppressed.
 */
export function longPressHandlers(onLongPress?: () => void): LongPressHandlers {
  return {
    onPointerDown: (event) => {
      if (!onLongPress || (event.pointerType === "mouse" && event.button !== 0))
        return;
      const element = event.currentTarget;
      // A fresh press: forget a long press whose click never came.
      window.clearTimeout(presses.get(element)?.timer);
      presses.delete(element);
      element.dataset.press = "holding";
      const timer = window.setTimeout(() => {
        const press = presses.get(element);
        if (!press) return;
        press.fired = true;
        element.dataset.press = "fired";
        navigator.vibrate?.(10);
        onLongPress();
      }, LONG_PRESS_MS);
      presses.set(element, {
        timer,
        x: event.clientX,
        y: event.clientY,
        fired: false,
      });
    },
    onPointerMove: (event) => {
      const press = presses.get(event.currentTarget);
      if (!press || press.fired) return;
      if (
        Math.hypot(event.clientX - press.x, event.clientY - press.y) >
        MOVE_TOLERANCE
      )
        cancel(event.currentTarget);
    },
    onPointerUp: (event) => {
      const press = presses.get(event.currentTarget);
      if (press) window.clearTimeout(press.timer);
      delete event.currentTarget.dataset.press;
    },
    onPointerLeave: (event) => cancel(event.currentTarget),
    onPointerCancel: (event) => cancel(event.currentTarget),
    onClickCapture: (event) => {
      const press = presses.get(event.currentTarget);
      if (!press?.fired) return;
      presses.delete(event.currentTarget);
      event.preventDefault();
      event.stopPropagation();
    },
    onContextMenu: (event) => {
      if (onLongPress) event.preventDefault();
    },
  };
}
