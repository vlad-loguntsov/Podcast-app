import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Text } from "@/shared/ui/typography";
import type { ComponentEntry } from "./componentsAnalysis";
import type { ComponentSamples } from "./componentsSamples";
import { ComponentsPreview } from "./ComponentsPreview";
import { useComponentsCard } from "./useComponentsCard";

/** One component: name, label, what the label is based on, live preview. */
export function ComponentsCard({
  entry,
  samples,
}: {
  entry: ComponentEntry;
  samples: ComponentSamples;
}) {
  const { place, label, facts } = useComponentsCard(entry);
  return (
    <Card data-component={entry.name} data-label={entry.label}>
      <CardHeader>
        <CardTitle>{entry.name}</CardTitle>
        <CardDescription>{place}</CardDescription>
        <CardAction>
          <Badge variant={entry.label === "own" ? "default" : "soft"}>
            {label}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <dl className="flex flex-col gap-1 empty:hidden">
          {facts.map((fact) => (
            <div key={fact.term}>
              <Text as="span" variant="small">
                <dt className="inline text-foreground">{fact.term}: </dt>
                <dd className="inline">{fact.text}</dd>
              </Text>
            </div>
          ))}
        </dl>
        <ComponentsPreview entry={entry} samples={samples} />
      </CardContent>
    </Card>
  );
}
