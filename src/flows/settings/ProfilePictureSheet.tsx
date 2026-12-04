import { CameraIcon, ImagesIcon, TrashIcon } from "@phosphor-icons/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  sheetBodyClass,
  sheetGroupClass,
  sheetHeaderRowClass,
  sheetHeaderTextClass,
  sheetRowClass,
  sheetRowDestructiveClass,
  sheetRowTileClass,
  sheetRowTileDestructiveClass,
} from "@/shared/ui/sheetClasses";
import { Monogram } from "@/shared/ui/Monogram";
import type { ProfilePictureSheetProps } from "./ProfilePictureSheet.types";

/**
 * Profile photo sheet (E5-6): the current photo (or initials) in the header,
 * Take photo and Choose from library on one card and, when there is a photo,
 * Remove photo alone on a second card in the destructive colour. Simulated:
 * the screen swaps in a sample photo and shows a toast.
 */
export function ProfilePictureSheet({
  open,
  onOpenChange,
  initials,
  avatar,
  onTakePhoto,
  onChoosePhoto,
  onRemovePhoto,
}: ProfilePictureSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className={sheetHeaderRowClass}>
          <Avatar className="size-16 after:hidden">
            {avatar && (
              <AvatarImage src={avatar} alt="" className="object-cover" />
            )}
            <AvatarFallback>
              <Monogram>{initials}</Monogram>
            </AvatarFallback>
          </Avatar>
          <div className={sheetHeaderTextClass}>
            <DrawerTitle>Profile photo</DrawerTitle>
            <DrawerDescription>
              {avatar
                ? "This is how you appear in the app."
                : "No photo yet. Your initials show instead."}
            </DrawerDescription>
          </div>
        </DrawerHeader>
        <div className={sheetBodyClass}>
          <div className={sheetGroupClass}>
            <DrawerClose asChild>
              <Button
                variant="ghost"
                onClick={onTakePhoto}
                className={sheetRowClass}
              >
                <span aria-hidden className={sheetRowTileClass}>
                  <CameraIcon weight="fill" />
                </span>
                Take photo
              </Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button
                variant="ghost"
                onClick={onChoosePhoto}
                className={sheetRowClass}
              >
                <span aria-hidden className={sheetRowTileClass}>
                  <ImagesIcon weight="fill" />
                </span>
                Choose from library
              </Button>
            </DrawerClose>
          </div>
          {avatar && (
            <div className={sheetGroupClass}>
              <DrawerClose asChild>
                <Button
                  variant="ghost"
                  onClick={onRemovePhoto}
                  className={sheetRowDestructiveClass}
                >
                  <span aria-hidden className={sheetRowTileDestructiveClass}>
                    <TrashIcon weight="fill" />
                  </span>
                  Remove photo
                </Button>
              </DrawerClose>
            </div>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
