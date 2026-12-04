// The wizard's step order, where the deck rests on each step, and the
// bottom button's label and destination (PD-29: "Skip for now" until
// something is chosen, then "Continue · 3 teams").

import type { DeckMediaCardData } from "@/shared/ui/Deck.types";
import type { OnboardingStep } from "./useOnboardingScreenData";

export const STEPS: OnboardingStep[] = [
  "intro",
  "leagues",
  "teams",
  "shows",
  "notifications",
  "ready",
];
const slotIds = (count: number) =>
  Array.from({ length: count }, (_, i) => `slot-${i}`);
const EMPTY_SLOTS = slotIds(5);
/** While picking, at least two dashed slots wait after the last card. */
const NEXT_SLOT_COUNT = 2;
/** With only slots on screen, the middle one is centred. */
const SLOTS_CENTRE = 2;

/**
 * The dashed slots after the cards. Up to Teams the deck keeps five places,
 * so each pick fills the next slot in place; later steps show only cards,
 * unless there are none yet (the Wave joins only on Ready).
 */
export function deckSlots(step: OnboardingStep, cardCount: number) {
  const index = STEPS.indexOf(step);
  if (index <= STEPS.indexOf("teams"))
    return slotIds(Math.max(EMPTY_SLOTS.length - cardCount, NEXT_SLOT_COUNT));
  return cardCount || step === "ready" ? [] : EMPTY_SLOTS;
}

export const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

/**
 * Where the deck rests when a step opens. Teams rests on the newest pick
 * (or the first slot, where the first pick will land); Shows and
 * Notifications on the first team; Ready on the Wave, now first.
 */
export function restingIndex(step: OnboardingStep, teamCount: number) {
  if (step === "teams") return Math.max(teamCount - 1, 0);
  if (step === "shows" || step === "notifications" || step === "ready")
    return 0;
  return SLOTS_CENTRE;
}

/**
 * Where Back leads, from Teams on. Without teams there were no shows to pick,
 * so Notifications goes back to Teams.
 */
export function previousStep(step: OnboardingStep, teamCount: number) {
  if (step === "notifications" && !teamCount) return "teams";
  return STEPS[STEPS.indexOf(step) - 1];
}
export const canGoBack = (step: OnboardingStep) =>
  STEPS.indexOf(step) >= STEPS.indexOf("teams");

/**
 * The card while it is being set up: no "2 new" and no episode segments, they
 * belong to a card that is already playing somewhere (PO 2026-12-04).
 */
export const setupCard = (card: DeckMediaCardData): DeckMediaCardData => ({
  ...card,
  tags: card.tags.filter((tag) => tag.kind !== "new"),
  episodes: card.episodes.slice(0, 1),
});

type BottomAction = { label: string; chosen: boolean; next: OnboardingStep };

const skipTo = (next: OnboardingStep): BottomAction => ({
  label: "Skip for now",
  chosen: false,
  next,
});

/**
 * The bottom button. Skipping Teams jumps over Shows (no teams, no team
 * shows) to Notifications; the deck then holds only the Wave.
 */
export function bottomAction(
  step: OnboardingStep,
  counts: { leagues: number; teams: number },
): BottomAction {
  switch (step) {
    case "intro":
      return { label: "Let's go", chosen: true, next: "leagues" };
    case "leagues":
      return counts.leagues
        ? {
            label: `Continue · ${plural(counts.leagues, "league")}`,
            chosen: true,
            next: "teams",
          }
        : skipTo("teams");
    case "teams":
      return counts.teams
        ? {
            label: `Continue · ${plural(counts.teams, "team")}`,
            chosen: true,
            next: "shows",
          }
        : skipTo("notifications");
    case "shows":
      return { label: "Continue", chosen: true, next: "notifications" };
    default:
      return { label: "Continue", chosen: true, next: "ready" };
  }
}
