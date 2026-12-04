import type { RowTitleProps } from "./RowTitle.types";
import { rowTitleToneClass } from "./rowTitleTones";
import { Text } from "./typography";

/**
 * Row title (D8): the theme's `text-row-title` style, 15/20 semibold, for
 * episode and news rows, cards, the mini-player, the player's compact bar,
 * Shorts titles and the feed's "Earlier" divider. Body size on a tighter
 * line, so two-line titles stay compact. Colour comes from `tone` (D25):
 * `content` (88%) by default, because a row title is content, not the
 * screen's focus; `focus` for the one main object (the player's compact bar,
 * text over a short); `utility` for dividers.
 */
export function RowTitle({
  children,
  className,
  as = "div",
  tone = "content",
}: RowTitleProps) {
  return (
    <Text
      as={as}
      variant={null}
      className={`text-row-title ${rowTitleToneClass[tone]} ${className ?? ""}`}
    >
      {children}
    </Text>
  );
}
