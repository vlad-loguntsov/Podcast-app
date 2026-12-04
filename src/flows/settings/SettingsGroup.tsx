import type { ReactNode } from "react";
import { ItemGroup } from "@/components/ui/item";
import { Text } from "@/shared/ui/typography";

/**
 * A titled group of settings rows on one soft-fill card (PD-22: the grouped
 * list every phone settings screen uses). No outlines; the card is the group.
 */
export function SettingsGroup({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2">
      {title && (
        <Text
          variant="small"
          as="div"
          className="px-3.5 text-subtle-foreground"
        >
          {title}
        </Text>
      )}
      <ItemGroup variant="card">{children}</ItemGroup>
    </section>
  );
}
