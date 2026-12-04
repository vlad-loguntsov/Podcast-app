import { BookOpen, EyeOff, Moon, Network, Sun, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { STORYBOOK_URL, FLOWMAP_URL } from "./devUrls";
import { useDevBarPanel } from "./useDevBarPanel";

export function DevBarPanel() {
  const {
    hidden,
    barRef,
    pathname,
    role,
    roles,
    showBar,
    hideBar,
    changeRole,
    jumpToScreen,
    previewStates,
    variant,
    groups,
    mode,
    toggle,
    onVariantChange,
  } = useDevBarPanel();
  if (hidden) {
    return (
      <Button
        size="sm"
        variant="secondary"
        onClick={showBar}
        className="fixed bottom-3 left-3 z-[9999] gap-1.5 shadow-md"
      >
        <Zap />
        Dev
      </Button>
    );
  }

  return (
    <TooltipProvider delayDuration={200}>
      {/* z-[9999] is an arbitrary SIZE, not an arbitrary colour — legal, and
          necessary because shadcn overlays sit at z-50. */}
      <div
        ref={barRef}
        data-foundry-devbar
        className="fixed inset-x-0 top-0 z-[9999] border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80"
      >
        <div className="mx-auto flex min-h-12 w-full max-w-[1600px] flex-wrap items-center justify-between gap-2 px-3 py-1">
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="shrink-0 font-mono text-[10px] tracking-wider"
            >
              DEV
            </Badge>

            {/* Tabs, not a radio group: this is a view filter, not form input. */}
            <Tabs
              value={role}
              onValueChange={changeRole}
              className="max-w-full overflow-x-auto"
            >
              <TabsList
                data-foundry-role
                aria-label="Filter by role"
                className="h-7"
              >
                {roles.map((choice) => (
                  <TabsTrigger
                    key={choice}
                    value={choice}
                    className="h-5 px-2 text-xs capitalize"
                  >
                    {choice}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            {/* value={undefined} keeps the placeholder showing after a jump, so
                the control reads as an action rather than as current state. */}
            <Select value={undefined} onValueChange={jumpToScreen}>
              <SelectTrigger
                data-foundry-jump
                aria-label="Jump to screen"
                size="sm"
                className="w-[280px] max-w-full"
              >
                <SelectValue placeholder="Jump to screen…" />
              </SelectTrigger>
              <SelectContent className="z-[10000]">
                {groups.length === 0 ? (
                  <div className="px-2 py-6 text-center text-xs text-muted-foreground">
                    No screens yet — add one to src/flows/routes.tsx
                  </div>
                ) : (
                  groups.map(([flow, items]) => (
                    <SelectGroup key={flow}>
                      <SelectLabel>{flow}</SelectLabel>
                      {items.map((choice) => (
                        <SelectItem key={choice.path} value={choice.path}>
                          {choice.label}
                          <span className="ml-2 font-mono text-xs text-muted-foreground">
                            {choice.path}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))
                )}
              </SelectContent>
            </Select>

            {previewStates && (
              <Select value={variant} onValueChange={onVariantChange}>
                <SelectTrigger
                  data-foundry-preview
                  aria-label="Screen state"
                  size="sm"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="z-[10000]">
                  {previewStates.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <span
              data-foundry-route
              title={pathname}
              className="max-w-40 truncate rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground"
            >
              {pathname}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="sm" variant="ghost" className="gap-1.5" asChild>
                  <a
                    aria-label="Flow map"
                    href={FLOWMAP_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Network />
                    <span className="hidden sm:inline">Flow map</span>
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent>How all screens connect</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="sm" variant="ghost" className="gap-1.5" asChild>
                  <a
                    aria-label="Storybook"
                    href={STORYBOOK_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BookOpen />
                    <span className="hidden sm:inline">Storybook</span>
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Browse components in Storybook</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label="Toggle theme"
                  onClick={toggle}
                >
                  {mode === "dark" ? <Sun /> : <Moon />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                Switch to {mode === "dark" ? "light" : "dark"} theme
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label="Hide bar"
                  onClick={hideBar}
                >
                  <EyeOff />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Hide bar</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
      {/* Pushes normal flow content down. Fixed/sticky chrome must use
          top-(--devbar-height) instead — a spacer cannot move it. */}
      <div className="h-(--devbar-height)" />
    </TooltipProvider>
  );
}
