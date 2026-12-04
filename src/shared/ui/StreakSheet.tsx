import {
  CheckIcon,
  FireIcon,
  InfoIcon,
  PlayIcon,
  ShieldCheckIcon,
  TrophyIcon,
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
import { Progress } from "@/components/ui/progress";
import { RowTitle } from "./RowTitle";
import { sheetScrollFadeClass } from "./sheetClasses";
import type { StreakSheetProps } from "./StreakSheet.types";
import { streakDayDelayClasses } from "./streakMotion";
import { Heading, Text } from "./typography";

/**
 * Streak sheet (E3-16, PD-9): the app-wide listening streak as a small
 * celebration. Flame hero with the title, this week's days, the next
 * milestone and, while today does not count yet, one gentle action: play
 * today's episode. Opened from the streak chip in any tab header. A screen
 * that passes only `days` gets the hero and the rule. One missed day a week
 * is a rest day (PO 2026-12-03): a shield on that day in the week, and a
 * line under the milestone says whether it is still left.
 */
export function StreakSheet({
  open,
  onOpenChange,
  days,
  streak,
  onPlayToday,
}: StreakSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent
        data-status={streak?.status ?? "active"}
        className="group/streak"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-radial-[ellipse_at_50%_0%] from-chart-4/22 to-transparent to-70% group-data-[status=broken]/streak:from-foreground/6"
        />
        <DrawerHeader className="relative items-center gap-1 pt-5 pb-2 text-center">
          <span className="relative mb-2 grid size-24 place-items-center">
            <span
              aria-hidden
              className="absolute inset-2 animate-pulse rounded-full bg-chart-4/25 blur-xl group-data-[status=broken]/streak:hidden group-data-[status=pending]/streak:bg-chart-4/12 motion-reduce:animate-none"
            />
            <FireIcon
              weight="fill"
              className="relative size-16 text-chart-4 duration-500 ease-[cubic-bezier(.34,1.45,.5,1)] animate-in fade-in zoom-in-50 group-data-[status=broken]/streak:text-subtle-foreground group-data-[status=pending]/streak:opacity-70 motion-reduce:animate-none"
            />
          </span>
          <DrawerTitle>
            <Heading
              level={1}
              as="div"
              className="delay-100 duration-500 animate-in fill-mode-backwards fade-in slide-in-from-bottom-2 motion-reduce:animate-none"
            >
              {streak?.title ?? `${days}-day streak`}
            </Heading>
          </DrawerTitle>
          <DrawerDescription>
            {streak?.message ?? "Listen every day to keep it going."}
          </DrawerDescription>
        </DrawerHeader>

        <div
          className={`relative flex flex-col gap-3 overflow-y-auto px-4 ${sheetScrollFadeClass}`}
        >
          {streak && (
            <ol
              aria-label="This week"
              className="flex justify-between rounded-xl bg-fill-soft px-3 py-3.5"
            >
              {streak.week.map((day, i) => (
                <li
                  key={day.id}
                  aria-label={day.name}
                  data-state={day.state}
                  className={`group/day flex w-9 flex-col items-center gap-1.5 duration-300 animate-in fill-mode-backwards fade-in zoom-in-75 motion-reduce:animate-none ${streakDayDelayClasses[i % streakDayDelayClasses.length]}`}
                >
                  <span className="grid size-9 place-items-center rounded-full bg-fill-soft text-background group-data-[state=done]/day:bg-chart-4 group-data-[state=today]/day:border-2 group-data-[state=today]/day:border-dashed group-data-[state=today]/day:border-chart-4/70 group-data-[state=today]/day:bg-transparent group-data-[state=today-done]/day:bg-chart-4 group-data-[state=today-done]/day:ring-2 group-data-[state=today-done]/day:ring-chart-4/35 group-data-[state=today-done]/day:ring-offset-2 group-data-[state=today-done]/day:ring-offset-popover group-data-[state=rest]/day:bg-chart-4/15 group-data-[state=rest]/day:text-chart-4">
                    <FireIcon
                      weight="fill"
                      className="hidden size-4 group-data-[state=done]/day:block group-data-[state=today-done]/day:block"
                    />
                    <ShieldCheckIcon
                      weight="fill"
                      className="hidden size-4 group-data-[state=rest]/day:block"
                    />
                    <span className="hidden size-1.5 rounded-full bg-subtle-foreground group-data-[state=missed]/day:block" />
                  </span>
                  <Text
                    as="span"
                    variant="small"
                    className="text-subtle-foreground group-data-[state=today]/day:text-foreground group-data-[state=today-done]/day:text-foreground"
                  >
                    {day.label}
                  </Text>
                </li>
              ))}
            </ol>
          )}

          {streak && (
            <div className="flex flex-col gap-3 rounded-xl bg-fill-soft p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-chart-4/15 text-chart-4">
                  <TrophyIcon weight="fill" className="size-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <RowTitle>{streak.milestone.label}</RowTitle>
                  <Text as="span" variant="small">
                    {streak.best}
                  </Text>
                </div>
                <Text as="span" variant="small" className="text-foreground">
                  {streak.milestone.caption}
                </Text>
              </div>
              <Progress
                value={streak.milestone.value}
                aria-label={streak.milestone.label}
                variant="streak"
                size="lg"
              />
              {streak.restDay && (
                <div
                  data-used={streak.restDay.used}
                  className="flex items-center gap-2 text-chart-4 data-[used=true]:text-subtle-foreground"
                >
                  <ShieldCheckIcon weight="fill" className="size-4 shrink-0" />
                  <Text
                    as="span"
                    variant="small"
                    className="text-muted-foreground"
                  >
                    {streak.restDay.label}
                  </Text>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-2.5 px-1 pt-1">
            <InfoIcon
              weight="fill"
              className="mt-0.5 size-4 shrink-0 text-subtle-foreground"
            />
            <Text variant="small">
              A day counts when you finish 90% of an episode. One missed day a
              week is a rest day and keeps your streak; miss another and it
              starts again from 1.
            </Text>
          </div>
        </div>

        <DrawerFooter className="relative gap-2 pt-4">
          {streak?.todayEpisode &&
          onPlayToday &&
          (streak.status === "pending" || streak.status === "broken") ? (
            <>
              <div className="mb-1 flex items-center gap-3 rounded-xl bg-fill-soft p-3">
                <img
                  src={streak.todayEpisode.artwork}
                  alt=""
                  className="size-11 shrink-0 rounded-sm object-cover"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <RowTitle className="truncate">
                    {streak.todayEpisode.title}
                  </RowTitle>
                  <Text
                    as="span"
                    variant="small"
                    className="truncate text-subtle-foreground"
                  >
                    {streak.todayEpisode.meta}
                  </Text>
                </div>
              </div>
              <Button size="cta" onClick={onPlayToday}>
                <PlayIcon weight="fill" data-icon="inline-start" />
                Play today's episode
              </Button>
              <DrawerClose asChild>
                <Button variant="ghost" className="text-muted-foreground">
                  Not now
                </Button>
              </DrawerClose>
            </>
          ) : (
            <DrawerClose asChild>
              <Button variant="secondary" size="cta">
                <CheckIcon weight="bold" data-icon="inline-start" />
                Got it
              </Button>
            </DrawerClose>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
