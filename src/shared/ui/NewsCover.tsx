/**
 * @custom Generated news cover (colour wash, pattern, crest, glyph): shadcn has no artwork component.
 * @approved Vlad Loguntsov 2026-12-04
 */
import { NewspaperIcon, ShieldIcon } from "@phosphor-icons/react";
import type { NewsCoverData } from "./NewsCover.types";
import { newsCoverToneClasses } from "./newsCoverTones";
import { EntityThumb } from "./EntityThumb";

/**
 * Generated cover for a news story without a photo (16:9), the kind a news
 * system makes on its own: a wash in the team colour over the card fill, a
 * fine line pattern, the team crest top-left and the category glyph large and
 * faint on the right. No category label (PO 2026-12-03: only the wash, the
 * glyph and the crest; the headline and the tags below say the rest). Same layout
 * for every story, only colour, crest and glyph change. Decorative: the
 * headline below the cover says what the story is. The top-right corner is
 * kept clear for the card's ⋯ (PO 2026-12-03); the faint glyph sits lower
 * right, under it. `size="thumb"` is the small version for a sheet header:
 * wash, pattern and the crest centred, nothing else.
 */
export function NewsCover({
  tag,
  tone = 1,
  icon: CategoryIcon = NewspaperIcon,
  size = "card",
}: NewsCoverData) {
  if (size === "thumb")
    return (
      <div
        aria-hidden
        className="pointer-events-none relative aspect-video h-12 shrink-0 overflow-hidden rounded-sm bg-card"
      >
        <div
          className={`absolute inset-0 bg-linear-to-br to-transparent to-90% ${newsCoverToneClasses[tone]}`}
        />
        <div className="absolute inset-0 opacity-[.07] [background-image:repeating-linear-gradient(135deg,var(--color-foreground)_0_1px,transparent_1px_6px)]" />
        <EntityThumb
          kind="team"
          src={tag.logo}
          icon={tag.icon ?? ShieldIcon}
          size="xs"
          surface="imagery"
          className="absolute top-1/2 left-1/2 -translate-1/2"
        />
      </div>
    );
  return (
    <div
      aria-hidden
      className="pointer-events-none relative aspect-video w-full overflow-hidden bg-card"
    >
      <div
        className={`absolute inset-0 bg-linear-to-br to-transparent to-90% ${newsCoverToneClasses[tone]}`}
      />
      <div className="absolute inset-0 opacity-[.07] [background-image:repeating-linear-gradient(135deg,var(--color-foreground)_0_1px,transparent_1px_12px)]" />
      <CategoryIcon
        weight="fill"
        className="absolute top-1/2 -right-[6%] size-[62%] -translate-y-1/2 text-foreground/[.09]"
      />
      <EntityThumb
        kind="team"
        src={tag.logo}
        icon={tag.icon ?? ShieldIcon}
        size="sm"
        surface="imagery"
        className="absolute top-3.5 left-3.5"
      />
    </div>
  );
}
