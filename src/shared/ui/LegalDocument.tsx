import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "./ErrorState";
import { Heading, Text } from "./typography";
import type { LegalDocumentProps } from "./LegalDocument.types";

/**
 * Body of a legal document, Terms of Service or Privacy Policy (E1-5, E1-6,
 * E5-2): updated date, a lead paragraph, then numbered sections in a
 * readable column. Used by /legal/* (signed out), /settings/legal/* and the
 * sign-up sheet; each frame adds its own title and back.
 */
export function LegalDocument({
  updated,
  intro,
  sections,
  status = "ready",
  onRetry,
}: LegalDocumentProps) {
  if (status === "loading")
    return (
      <div className="flex flex-col gap-3" aria-label="Loading">
        <Skeleton className="h-4 w-2/5" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="mt-6 h-5 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  if (status === "error")
    return <ErrorState title="Couldn't load this document" onRetry={onRetry} />;
  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        {updated && <Text variant="small">{updated}</Text>}
        <Text variant="lead" className="text-foreground">
          {intro}
        </Text>
      </header>
      <Separator />
      {sections.map((section) => (
        <section key={section.heading} className="flex flex-col gap-2">
          <Heading level={4} as="h2" className="text-content-foreground">
            {section.heading}
          </Heading>
          {section.paragraphs.map((paragraph) => (
            <Text key={paragraph} variant="muted">
              {paragraph}
            </Text>
          ))}
          {section.bullets && (
            <ul className="flex list-disc flex-col gap-1 pl-5 marker:text-subtle-foreground">
              {section.bullets.map((bullet) => (
                <li key={bullet}>
                  <Text variant="muted" as="span">
                    {bullet}
                  </Text>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}
