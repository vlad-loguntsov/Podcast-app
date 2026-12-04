import { playerMorphRef } from "@/shared/ui/miniPlayerMorph";
import { pageLayerRef } from "@/shared/ui/screenTransition";

/**
 * Ref callback of the player frame: it is a page layer (D6 transitions,
 * screenTransition.ts) and the morph target (miniPlayerMorph.ts). The page
 * layer goes first: during a morph it plays nothing and leaves the old page
 * for the morph to claim.
 */
export function playerFrameRef(node: HTMLDivElement | null) {
  const leave = pageLayerRef(node);
  playerMorphRef(node);
  return leave;
}
