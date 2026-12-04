import type { CaptionProps } from "./Caption.types";
import { Text } from "./typography";

/**
 * Caption (D8): the theme's `text-caption` style, 11/14 medium, for tab
 * labels, tag names, shorts labels and the skip numbers in the player. It has
 * no colour of its own and takes the colour of its tab, tag or button: put a
 * colour on the parent, never in className.
 */
export function Caption({ children, className, as = "span" }: CaptionProps) {
  return (
    <Text as={as} variant={null} className={`text-caption ${className ?? ""}`}>
      {children}
    </Text>
  );
}
