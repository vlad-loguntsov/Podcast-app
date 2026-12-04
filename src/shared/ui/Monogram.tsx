import type { MonogramProps } from "./Monogram.types";
import { Text } from "./typography";

/**
 * Monogram (D8): the theme's `text-monogram` style, 19/24 semibold, for the
 * initials inside an avatar fallback or a crest when there is no photo. It
 * takes the colour of the avatar it sits in.
 */
export function Monogram({ children, className }: MonogramProps) {
  return (
    <Text
      as="div"
      variant={null}
      className={`text-monogram ${className ?? ""}`}
    >
      {children}
    </Text>
  );
}
