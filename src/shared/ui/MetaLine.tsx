import { Text } from "./typography";
import { TeamTag } from "./TeamTag";
import { MetaTime } from "./MetaTime";
import type { MetaLineProps } from "./MetaLine.types";

/**
 * Meta line (D7, D27): team tag · source · time, small text at the meta
 * level (D25), 6px gaps, the source truncating and the time always at the
 * right end. One component for episode, news and queue rows, news cards,
 * the news page and the show hero, so the line looks the same everywhere.
 */
export function MetaLine({ tag, source, time, className }: MetaLineProps) {
  return (
    <Text
      as="div"
      variant="small"
      data-slot="meta-line"
      className={`flex items-center gap-1.5 text-subtle-foreground ${className ?? ""}`}
    >
      {tag && <TeamTag {...tag} />}
      <span className="min-w-0 truncate">{source}</span>
      {time && <MetaTime className="ml-auto shrink-0">{time}</MetaTime>}
    </Text>
  );
}
