import {
  ArrowCounterClockwiseIcon,
  CaretRightIcon,
  CheckIcon,
  PlayIcon,
  PlusIcon,
  WaveformIcon,
} from "@phosphor-icons/react";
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
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { RowTitle } from "./RowTitle";
import {
  sheetScrollBodyClass,
  sheetScrollFooterClass,
  sheetSectionLabelClass,
} from "./sheetClasses";
import { Heading, Text } from "./typography";
import type { TuneWaveSheetProps } from "./TuneWaveSheet.types";
import { chipClass, tunePickMediaClass } from "./tuneWaveClasses";
import { EntityThumb } from "./EntityThumb";

/**
 * "Tune your wave" (PD-7, right slot on the Wave card): a small control
 * panel. The header carries the wave's art and a live count of what it will
 * play; chips turn teams and topics on or off; two segmented controls set
 * the mix and the episode length; In your wave lists the result. Play wave loads
 * it into the wave card and plays it. The tuning is remembered (PO
 * 2026-12-03); Settings → Preferences opens the same sheet with Save
 * (`action="save"`) instead of Play wave.
 */
export function TuneWaveSheet({
  open,
  onOpenChange,
  cover,
  title,
  summary,
  teams,
  topics,
  mix,
  mixOptions,
  onMixChange,
  length,
  lengthOptions,
  onLengthChange,
  preview,
  canPlay,
  onPlay,
  changed,
  onReset,
  action = "play",
  onAllPreferences,
}: TuneWaveSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        {/* The art is blurred, and a blur paints a few px past its box: clip
            it, or the bleed below the fade reads as a line under Teams (T-040). */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden"
        >
          {cover && (
            <img
              src={cover}
              alt=""
              className="size-full object-cover opacity-45 blur-[2px]"
            />
          )}
          <span className="absolute inset-0 edge-fade edge-fade-b edge-fade-popover" />
        </div>

        <DrawerHeader className="relative gap-3 pt-5 pb-3">
          <div className="flex items-center gap-1.5">
            <span className="grid size-6 place-items-center rounded-full glass text-foreground">
              <WaveformIcon weight="fill" className="size-3.5" />
            </span>
            <Text
              as="span"
              variant="small"
              className="truncate text-foreground"
            >
              {title}
            </Text>
          </div>
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <DrawerTitle>Tune your wave</DrawerTitle>
              <DrawerDescription aria-live="polite" className="text-foreground">
                {summary}
              </DrawerDescription>
            </div>
            <div aria-hidden className="flex shrink-0 -space-x-3 pb-0.5">
              {preview.map((row) => (
                <img
                  key={row.id}
                  src={row.artwork}
                  alt=""
                  className="size-10 rounded-sm object-cover shadow-thumb ring-2 ring-popover duration-300 animate-in fade-in zoom-in-75 motion-reduce:animate-none"
                />
              ))}
            </div>
          </div>
        </DrawerHeader>

        <div className={`pt-1 ${sheetScrollBodyClass}`}>
          {teams.length > 0 && (
            <section className="flex flex-col gap-2.5">
              <Heading level={4} as="h3" className={sheetSectionLabelClass}>
                Teams
              </Heading>
              <div className="flex flex-wrap gap-2">
                {teams.map((item) => (
                  <Toggle
                    key={item.id}
                    pressed={item.checked}
                    onPressedChange={item.onToggle}
                    aria-label={item.label}
                    variant="chip"
                    className={chipClass}
                  >
                    <EntityThumb
                      kind="team"
                      src={item.logo}
                      size="xs"
                      className={tunePickMediaClass}
                    />
                    {item.label}
                    <CheckIcon
                      weight="bold"
                      className="hidden size-3.5! group-data-[state=on]/chip:block"
                    />
                    <PlusIcon
                      weight="bold"
                      className="size-3.5! group-data-[state=on]/chip:hidden"
                    />
                  </Toggle>
                ))}
              </div>
            </section>
          )}

          <section className="flex flex-col gap-2.5">
            <Heading level={4} as="h3" className={sheetSectionLabelClass}>
              Topics
            </Heading>
            <div className="flex flex-wrap gap-2">
              {topics.map((item) => (
                <Toggle
                  key={item.id}
                  pressed={item.checked}
                  onPressedChange={item.onToggle}
                  aria-label={item.label}
                  variant="chip"
                  className={chipClass}
                >
                  <EntityThumb
                    kind="topic"
                    icon={item.icon}
                    size="xs"
                    className={tunePickMediaClass}
                  />
                  {item.label}
                  <CheckIcon
                    weight="bold"
                    className="hidden size-3.5! group-data-[state=on]/chip:block"
                  />
                  <PlusIcon
                    weight="bold"
                    className="size-3.5! group-data-[state=on]/chip:hidden"
                  />
                </Toggle>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-2.5">
            <Heading level={4} as="h3" className={sheetSectionLabelClass}>
              Mix
            </Heading>
            <ToggleGroup
              type="single"
              spacing={0}
              value={mix}
              onValueChange={onMixChange}
              aria-label="Mix"
              variant="segment"
            >
              {mixOptions.map((option) => (
                <ToggleGroupItem key={option.value} value={option.value}>
                  {option.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </section>

          <section className="flex flex-col gap-2.5">
            <Heading level={4} as="h3" className={sheetSectionLabelClass}>
              Episode length
            </Heading>
            <ToggleGroup
              type="single"
              spacing={0}
              value={length}
              onValueChange={onLengthChange}
              aria-label="Episode length"
              variant="segment"
            >
              {lengthOptions.map((option) => (
                <ToggleGroupItem key={option.value} value={option.value}>
                  {option.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </section>

          <section className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between">
              <Heading level={4} as="h3" className={sheetSectionLabelClass}>
                In your wave
              </Heading>
              {changed && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="-mr-2 text-muted-foreground"
                  onClick={onReset}
                >
                  <ArrowCounterClockwiseIcon
                    weight="bold"
                    data-icon="inline-start"
                  />
                  Reset
                </Button>
              )}
            </div>
            {preview.length > 0 ? (
              <ol className="flex flex-col">
                {preview.map((row) => (
                  <li
                    key={row.id}
                    className="flex items-center gap-3 py-2 duration-300 animate-in fade-in slide-in-from-bottom-1 motion-reduce:animate-none"
                  >
                    <Text
                      as="span"
                      variant="small"
                      className="w-3 text-subtle-foreground"
                    >
                      {row.position}
                    </Text>
                    <img
                      src={row.artwork}
                      alt=""
                      className="size-10 shrink-0 rounded-sm object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <RowTitle className="truncate">{row.title}</RowTitle>
                      <Text
                        as="span"
                        variant="small"
                        className="block truncate text-subtle-foreground"
                      >
                        {row.meta}
                      </Text>
                    </div>
                    <Text
                      as="span"
                      variant="small"
                      className="shrink-0 rounded-full bg-fill-soft px-2 py-0.5 text-muted-foreground"
                    >
                      {row.kind}
                    </Text>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="flex flex-col items-center gap-1 rounded-xl bg-fill-soft px-4 py-6 text-center">
                <WaveformIcon
                  weight="fill"
                  className="size-6 text-subtle-foreground"
                />
                <RowTitle>Nothing matches</RowTitle>
                <Text variant="small">
                  Turn a team or topic back on, or pick another length.
                </Text>
              </div>
            )}
          </section>
        </div>

        <DrawerFooter className={sheetScrollFooterClass}>
          <Button size="cta" disabled={!canPlay} onClick={onPlay}>
            {action === "play" && (
              <PlayIcon weight="fill" data-icon="inline-start" />
            )}
            {action === "play" ? "Play wave" : "Save"}
          </Button>
          {action === "save" ? (
            <DrawerClose asChild>
              <Button variant="ghost" className="text-muted-foreground">
                Cancel
              </Button>
            </DrawerClose>
          ) : (
            onAllPreferences && (
              <Button
                variant="ghost"
                className="text-muted-foreground"
                onClick={onAllPreferences}
              >
                All preferences
                <CaretRightIcon weight="bold" data-icon="inline-end" />
              </Button>
            )
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
