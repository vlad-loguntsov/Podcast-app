import { ExportIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

/** Round share button for the header's right end (document viewer). */
export function ShareButton({ onShare }: { onShare: () => void }) {
  return (
    <Button
      variant="soft"
      size="icon"
      aria-label="Share"
      onClick={onShare}
      className="size-10 [&_svg:not([class*='size-'])]:size-5"
    >
      <ExportIcon weight="fill" />
    </Button>
  );
}
