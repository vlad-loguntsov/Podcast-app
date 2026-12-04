import type { MetaTimeProps } from "./MetaTime.types";
import { Text } from "./typography";

/**
 * Meta time (D7, D8): the theme's `text-meta` style, 13/18 medium with the
 * body's tabular figures, for the time at the right end of a meta line
 * (episode, news and queue rows, news cards, deck cards, the news page). It
 * has no colour of its own and takes the meta line's colour.
 */
export function MetaTime({ children, className, as = "span" }: MetaTimeProps) {
  return (
    <Text as={as} variant={null} className={`text-meta ${className ?? ""}`}>
      {children}
    </Text>
  );
}
