import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Heading, Text } from "@/shared/ui/typography";
import { ComponentsCard } from "./ComponentsCard";
import type { ComponentSamples } from "./componentsSamples";
import { useComponentsCatalog } from "./useComponentsCatalog";

/** Every component of the app on one page, marked by where it comes from. */
export function ComponentsCatalog({ samples }: { samples: ComponentSamples }) {
  const catalog = useComponentsCatalog();
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-8 pb-16">
        <header className="flex flex-col gap-4">
          <Heading level={1}>Components</Heading>
          <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {catalog.labels.map((label) => (
              <div key={label.id}>
                <dt>
                  <Heading level={4} as="div">
                    {label.title} · {label.count}
                  </Heading>
                </dt>
                <dd>
                  <Text as="span" variant="small">
                    {label.meaning}
                  </Text>
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="sticky top-0 z-40 -mx-4 flex flex-col gap-3 bg-background px-4 py-3">
          <Input
            type="search"
            variant="soft"
            aria-label="Search components"
            placeholder="Search by name"
            value={catalog.query}
            onChange={catalog.onQueryChange}
          />
          <div className="-mx-4 overflow-x-auto px-4 no-scrollbar">
            <ToggleGroup
              type="single"
              variant="chip"
              aria-label="Filter by label"
              value={catalog.filter}
              onValueChange={catalog.onFilterChange}
            >
              <ToggleGroupItem value="all">All {catalog.total}</ToggleGroupItem>
              {catalog.labels.map((label) => (
                <ToggleGroupItem key={label.id} value={label.id}>
                  {label.title} {label.count}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </div>

        {catalog.groups.map((group) => (
          <section key={group.id} className="flex flex-col gap-4">
            <Heading level={2}>{group.title}</Heading>
            <div className="grid gap-4 lg:grid-cols-2">
              {group.entries.map((entry) => (
                <ComponentsCard
                  key={entry.path}
                  entry={entry}
                  samples={samples}
                />
              ))}
            </div>
          </section>
        ))}
        {catalog.groups.length === 0 && (
          <Text variant="muted">No component matches.</Text>
        )}
      </div>
    </main>
  );
}
