import { CaretRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Heading } from "./typography";

/**
 * Section title with an optional link at the right end ("See all").
 * `large` uses Heading 2 (24/30, the hi-fi "Today" title); the default is
 * Heading 3 (19/24) for sections inside entity pages.
 */
export function SectionHeader({
  title,
  linkLabel,
  linkTo,
  large,
}: {
  title: string;
  linkLabel?: string;
  linkTo?: string;
  large?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Heading
        level={large ? 2 : 3}
        as="h2"
        className="text-content-foreground"
      >
        {title}
      </Heading>
      {linkLabel && linkTo && (
        <Button
          asChild
          variant="plain"
          size="sm"
          className="-mr-2 text-muted-foreground"
        >
          <Link to={linkTo}>
            {linkLabel}
            <CaretRightIcon weight="bold" data-icon="inline-end" />
          </Link>
        </Button>
      )}
    </div>
  );
}
