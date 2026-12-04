import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { HomeTagItem } from "./HomeTagBar.types";
import { useHomeTagBar } from "./useHomeTagBar";
import { EntityThumb } from "@/shared/ui/EntityThumb";

/**
 * The sticky tag bar (PD-13, hi-fi .tagbar): All, followed teams with their
 * logo, topics with an icon. One tag is on (inverted fill). A tag filters
 * the feed and scrolls it up under the bar. Scrolls sideways to the edge.
 * Chips are the Toggle `chip` variant (D27): soft fill with the glass blur,
 * so content passing under them stays a blur, never readable.
 */
export function HomeTagBar({ tags }: { tags: HomeTagItem[] }) {
  const { value, onValueChange } = useHomeTagBar(tags);
  return (
    <div className="flex overflow-x-auto px-4 no-scrollbar after:w-2 after:shrink-0 after:content-['']">
      <ToggleGroup
        type="single"
        variant="chip"
        value={value}
        onValueChange={onValueChange}
        aria-label="Filter the feed"
      >
        {tags.map((tag) => (
          <ToggleGroupItem key={tag.id} value={tag.id} className="group/tag">
            {tag.logo && <EntityThumb kind="team" src={tag.logo} size="chip" />}
            {tag.icon && (
              <EntityThumb kind="topic" icon={tag.icon} size="chip" />
            )}
            {tag.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
