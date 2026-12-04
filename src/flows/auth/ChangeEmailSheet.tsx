import type { ChangeEvent, FormEvent } from "react";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  sheetBodyClass,
  sheetHeaderRowClass,
  sheetHeaderTextClass,
  sheetIconMediaClass,
} from "@/shared/ui/sheetClasses";

/**
 * Change email on Verify email (E1-4): fix a typo in the address without
 * going back through the whole sign-up form. Sending closes the sheet and a
 * new link goes to the new address. Send link (white pill) over Cancel.
 */
export function ChangeEmailSheet({
  open,
  value,
  canSubmit,
  onChange,
  onSubmit,
  onOpenChange,
}: {
  open: boolean;
  value: string;
  canSubmit: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className={sheetHeaderRowClass}>
          <span aria-hidden className={sheetIconMediaClass}>
            <EnvelopeSimpleIcon weight="fill" />
          </span>
          <div className={sheetHeaderTextClass}>
            <DrawerTitle>Change email</DrawerTitle>
            <DrawerDescription>
              We'll send a new link to this address.
            </DrawerDescription>
          </div>
        </DrawerHeader>
        <form onSubmit={onSubmit} className="flex min-h-0 flex-col">
          <div className={sheetBodyClass}>
            <Field>
              <FieldLabel htmlFor="change-email">Email</FieldLabel>
              <Input
                id="change-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={value}
                onChange={onChange}
                variant="soft"
              />
            </Field>
          </div>
          <DrawerFooter>
            <Button type="submit" disabled={!canSubmit}>
              Send link
            </Button>
            <DrawerClose asChild>
              <Button type="button" variant="ghost">
                Cancel
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
