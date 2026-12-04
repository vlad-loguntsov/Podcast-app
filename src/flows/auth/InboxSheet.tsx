import { EnvelopeSimpleIcon, TrayIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Item, ItemContent, ItemMedia } from "@/components/ui/item";
import { RowTitle } from "@/shared/ui/RowTitle";
import {
  sheetBodyClass,
  sheetGroupClass,
  sheetHeaderRowClass,
  sheetHeaderTextClass,
  sheetIconMediaClass,
  sheetRowTileClass,
} from "@/shared/ui/sheetClasses";
import { Text } from "@/shared/ui/typography";

/**
 * Simulated email app (PD-28). Stands in for the user's real inbox so the
 * link in the email can be "tapped": the new email opens the success or
 * reset screen, the older one shows the expired-link screen. The header
 * names the address the mail went to, the way a mail app does; emails sit
 * on one soft-fill card, the unread one marked with a dot.
 */
export function InboxSheet({
  open,
  address,
  messages,
  onOpenChange,
}: {
  open: boolean;
  /** The address the emails went to, shown under the title. */
  address?: string;
  messages: {
    id: string;
    sender: string;
    subject: string;
    preview: string;
    time: string;
    unread?: boolean;
    to: string;
  }[];
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className={sheetHeaderRowClass}>
          <span aria-hidden className={sheetIconMediaClass}>
            <TrayIcon weight="fill" />
          </span>
          <div className={sheetHeaderTextClass}>
            <DrawerTitle>Inbox</DrawerTitle>
            <DrawerDescription className="truncate">
              {address ? address : "Tap an email to open its link."}
            </DrawerDescription>
          </div>
        </DrawerHeader>
        <div className={sheetBodyClass}>
          <div role="list" className={sheetGroupClass}>
            {messages.map((message) => (
              <Item
                key={message.id}
                asChild
                role="listitem"
                data-unread={message.unread ? "true" : undefined}
                variant="cell"
                className="group/mail items-start gap-3"
              >
                <Link to={message.to}>
                  <ItemMedia className={sheetRowTileClass}>
                    <EnvelopeSimpleIcon weight="fill" />
                  </ItemMedia>
                  <ItemContent className="min-w-0 gap-0.5">
                    <div className="flex items-center gap-2">
                      <Text
                        variant="small"
                        as="span"
                        className="min-w-0 flex-1 truncate group-data-[unread=true]/mail:text-content-foreground"
                      >
                        {message.sender}
                      </Text>
                      <span
                        aria-hidden
                        className="hidden size-2 shrink-0 rounded-full bg-chart-3 group-data-[unread=true]/mail:block"
                      />
                      <Text
                        variant="small"
                        as="span"
                        className="shrink-0 text-subtle-foreground"
                      >
                        {message.time}
                      </Text>
                    </div>
                    <RowTitle tone="content">{message.subject}</RowTitle>
                    <Text
                      variant="small"
                      as="span"
                      className="line-clamp-1 text-subtle-foreground"
                    >
                      {message.preview}
                    </Text>
                  </ItemContent>
                </Link>
              </Item>
            ))}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
