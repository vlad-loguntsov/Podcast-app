import { Text } from "@/shared/ui/typography";

/** Stands in for a preview that broke, so the rest of the page stays. */
export function ComponentsPreviewError() {
  return <Text variant="small">This preview failed to load.</Text>;
}
