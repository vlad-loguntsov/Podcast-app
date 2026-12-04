import { SignOutIcon, UsersIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import type { AdminFrameProps } from "./AdminFrame.types";

/**
 * Frame of the admin web panel: sections on the left, the page on the right.
 * On a narrow window the sections become one bar on top. Unlike the fan app
 * it is an ordinary web page: text can be selected (an email to copy).
 */
export function AdminFrame({ account, onLogOut, children }: AdminFrameProps) {
  return (
    <SidebarProvider
      data-admin
      className="bg-background text-foreground max-lg:flex-col"
    >
      <Sidebar
        collapsible="none"
        className="sticky top-(--devbar-height) z-20 h-[calc(100dvh-var(--devbar-height))] w-52 shrink-0 border-r max-lg:h-auto max-lg:w-full max-lg:flex-row max-lg:items-center max-lg:border-r-0 max-lg:border-b"
      >
        <SidebarHeader className="flex-row items-center gap-2.5 p-4">
          <img src="/brand/app-mark.svg" alt="" className="size-6" />
          <RowTitle tone="focus">Podcast App</RowTitle>
          <Text variant="small">Admin</Text>
        </SidebarHeader>
        <SidebarContent className="max-lg:hidden">
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive>
                  <Link to="/admin/users">
                    <UsersIcon weight="fill" />
                    <span>Users</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="flex-row items-center gap-2.5 p-4 max-lg:ml-auto">
          <EntityThumb kind="person" monogram={account.initials} size="sm" />
          <Text as="div" className="min-w-0 flex-1 truncate max-sm:hidden">
            {account.name}
          </Text>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Log out"
            title="Log out"
            onClick={onLogOut}
          >
            <SignOutIcon weight="bold" />
          </Button>
        </SidebarFooter>
      </Sidebar>
      {children}
      <Toaster position="bottom-center" />
    </SidebarProvider>
  );
}
