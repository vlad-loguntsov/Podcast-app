import { FileTextIcon } from "@phosphor-icons/react";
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
import { LegalDocument } from "@/shared/ui/LegalDocument";
import type { LegalSectionData } from "@/shared/ui/LegalDocument.types";
import {
  sheetHeaderRowClass,
  sheetHeaderTextClass,
  sheetIconMediaClass,
  sheetScrollBodyClass,
  sheetScrollFooterClass,
} from "@/shared/ui/sheetClasses";

/**
 * Terms or Privacy Policy over the sign-up form (E1-5, E1-6). A sheet, not a
 * page, so the email, password and checkbox the user already filled in stay
 * as they were when the sheet closes. Same document body as the legal pages;
 * the sheet opens at full height, and Done (white pill) closes it.
 */
export function LegalSheet({
  open,
  document,
  onOpenChange,
}: {
  open: boolean;
  document: {
    title: string;
    updated: string;
    intro: string;
    sections: LegalSectionData[];
  };
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-full">
        <DrawerHeader className={sheetHeaderRowClass}>
          <span aria-hidden className={sheetIconMediaClass}>
            <FileTextIcon weight="fill" />
          </span>
          <div className={sheetHeaderTextClass}>
            <DrawerTitle>{document.title}</DrawerTitle>
            <DrawerDescription>{document.updated}</DrawerDescription>
          </div>
        </DrawerHeader>
        <div className={sheetScrollBodyClass}>
          <LegalDocument intro={document.intro} sections={document.sections} />
        </div>
        <DrawerFooter className={sheetScrollFooterClass}>
          <DrawerClose asChild>
            <Button>Done</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
