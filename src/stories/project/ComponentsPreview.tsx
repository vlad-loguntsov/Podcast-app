import { CatchBoundary } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Text } from "@/shared/ui/typography";
import type { ComponentEntry } from "./componentsAnalysis";
import { ComponentsPreviewError } from "./ComponentsPreviewError";
import type { ComponentSamples } from "./componentsSamples";
import { useComponentsPreview } from "./useComponentsPreview";

/**
 * The live component. Kit examples show the first scenario and the ones for
 * our own variants. `contain-paint` keeps anything fixed inside the box.
 */
export function ComponentsPreview({
  entry,
  samples,
}: {
  entry: ComponentEntry;
  samples: ComponentSamples;
}) {
  const { boxRef, preview, frameOpen, openFrame, resetKey } =
    useComponentsPreview(entry, samples);
  return (
    <div ref={boxRef} className="min-h-10">
      {preview?.kind === "none" && (
        <Text variant="small">No preview here: open its screen to see it.</Text>
      )}
      {preview?.kind === "inline" && (
        <div className="relative isolate max-h-[480px] overflow-hidden rounded-lg bg-background p-4 contain-paint has-[>[data-catalog-state]]:max-h-none has-[>[data-catalog-state]]:rounded-xl has-[>[data-catalog-state]]:bg-transparent has-[>[data-catalog-state]]:p-0 [&>[data-catalog-state]:not(:first-child):not([data-catalog-state^=Project])]:hidden [&>[data-catalog-state]+[data-catalog-state]]:mt-4 [&>[data-catalog-state]]:ring-0">
          <CatchBoundary
            getResetKey={resetKey}
            errorComponent={ComponentsPreviewError}
          >
            {preview.element}
          </CatchBoundary>
        </div>
      )}
      {preview?.kind === "frame" &&
        (frameOpen ? (
          <iframe
            src={preview.src}
            title={`${entry.name} preview`}
            className="mx-auto h-[700px] w-full max-w-[390px] rounded-lg bg-background"
          />
        ) : (
          <Button variant="secondary" onClick={openFrame}>
            Show preview
          </Button>
        ))}
    </div>
  );
}
