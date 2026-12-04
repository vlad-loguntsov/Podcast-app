import { EntityThumb } from "./EntityThumb";
import type { TopBarTitleProps } from "./TopBarTitle.types";
import { Heading, Text } from "./typography";

/**
 * Compact top-bar title (D11): the one style for the title in a top bar
 * once the hero has scrolled away (Team, Show, Host, News) and in the
 * player's bar. Heading 4 on one line, the object's picture beside it at
 * 28px (EntityThumb, so the shape follows the kind), an optional small
 * label above ("Playing from").
 */
export function TopBarTitle({
  children,
  thumb,
  label,
  align = "start",
}: TopBarTitleProps) {
  return (
    <div
      data-slot="top-bar-title"
      data-align={align}
      className="flex min-w-0 flex-1 items-center gap-2.5 data-[align=center]:justify-center data-[align=center]:text-center"
    >
      {thumb && <EntityThumb {...thumb} size="xs" />}
      <div className="min-w-0">
        {label && (
          <Text as="div" variant="small" className="text-subtle-foreground">
            {label}
          </Text>
        )}
        <Heading level={4} as="div" className="truncate">
          {children}
        </Heading>
      </div>
    </div>
  );
}
