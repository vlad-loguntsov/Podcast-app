import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { FormAlert } from "@/shared/ui/FormAlert";
import { useProviderPromptScreen } from "./useProviderPromptScreen";
import { useProviderPromptScreenData } from "./useProviderPromptScreenData";

/**
 * Apple / Google stub (E1-1, E1-2, E1-8, E1-9). A plain bottom sheet that
 * marks where the provider's own screen opens: a title, one line, Continue
 * and Cancel. No logos, no fake account chooser. One path per provider
 * signs up new fans and signs in returning ones.
 */
export default function ProviderPromptScreen() {
  const data = useProviderPromptScreenData();
  const ui = useProviderPromptScreen(data);
  return (
    <AuthFrame>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 pb-40 text-subtle-foreground">
        <span className="grid size-14 place-items-center rounded-xl bg-fill-soft">
          <img src="/brand/app-mark.svg" alt="" className="h-5 w-auto" />
        </span>
        <Text variant="small" className="text-subtle-foreground">
          Podcast App
        </Text>
      </div>
      <Drawer open={ui.open} onOpenChange={ui.onOpenChange} modal={false}>
        <DrawerContent className="mx-auto max-w-[430px]">
          <DrawerHeader className="gap-1 px-5 pt-5 text-left group-data-[vaul-drawer-direction=bottom]/drawer-content:text-left">
            <DrawerTitle>{ui.title}</DrawerTitle>
            <DrawerDescription>
              The provider's own screen opens here.
            </DrawerDescription>
          </DrawerHeader>
          {ui.failed && (
            <div className="px-5 pt-2">
              <FormAlert title={ui.errorTitle} />
            </div>
          )}
          <DrawerFooter className="gap-3 pb-[max(env(safe-area-inset-bottom),1.5rem)]">
            <Button size="cta" disabled={ui.submitting} onClick={ui.onContinue}>
              {ui.submitting && <Spinner data-icon="inline-start" />}
              {ui.submitting ? "Connecting…" : ui.continueLabel}
            </Button>
            <Button
              variant="ghost"
              size="cta"
              disabled={ui.submitting}
              onClick={ui.onCancel}
            >
              Cancel
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </AuthFrame>
  );
}
