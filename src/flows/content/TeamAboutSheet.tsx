import {
  CaretRightIcon,
  PlusIcon,
  ShareFatIcon,
  TrophyIcon,
  UserMinusIcon,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
} from "@/components/ui/item";
import { RowTitle } from "@/shared/ui/RowTitle";
import {
  sheetGroupClass,
  sheetHeaderRowClass,
  sheetHeaderTextClass,
  sheetRowClass,
  sheetRowDestructiveClass,
  sheetRowTileClass,
  sheetRowTileDestructiveClass,
  sheetScrollBodyClass,
  sheetScrollFooterClass,
  sheetSectionLabelClass,
} from "@/shared/ui/sheetClasses";
import { Monogram } from "@/shared/ui/Monogram";
import { Heading, Text } from "@/shared/ui/typography";
import type { TeamAboutSheetProps } from "./TeamAboutSheet.types";

/**
 * About sheet of a team (E3-11, E3-13), opened from "More" on the one-line
 * About or from ⋯. Crest header over the faded hero, the story, three fact
 * tiles, achievements, in-app links (daily show, league, city) and the
 * team's actions (Share, Unfollow). Not following yet: Follow is the footer
 * pill.
 */
export function TeamAboutSheet({
  open,
  onOpenChange,
  name,
  meta,
  logo,
  monogram,
  backdrop,
  story,
  facts,
  achievements,
  links,
  following,
  onFollow,
  onShare,
  onUnfollow,
}: TeamAboutSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-44"
        >
          {backdrop && (
            <img
              src={backdrop}
              alt=""
              className="size-full object-cover opacity-50"
            />
          )}
          <span className="absolute inset-0 edge-fade edge-fade-b edge-fade-popover" />
        </div>

        <DrawerHeader className={`relative pt-6 ${sheetHeaderRowClass}`}>
          <Avatar variant="sheet" className="size-16">
            <AvatarImage src={logo} alt="" />
            <AvatarFallback>
              <Monogram>{monogram}</Monogram>
            </AvatarFallback>
          </Avatar>
          <div className={sheetHeaderTextClass}>
            <DrawerTitle>{name}</DrawerTitle>
            <DrawerDescription className="truncate">{meta}</DrawerDescription>
          </div>
        </DrawerHeader>

        <div className={sheetScrollBodyClass}>
          <Text className="text-content-foreground">{story}</Text>

          <dl className="grid grid-cols-3 gap-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-0.5 rounded-xl bg-fill-soft px-3 py-3"
              >
                <dt className="order-2">
                  <Text as="span" variant="small">
                    {fact.label}
                  </Text>
                </dt>
                <dd className="order-1">
                  <Heading level={3} as="div">
                    {fact.value}
                  </Heading>
                </dd>
              </div>
            ))}
          </dl>

          {achievements.length > 0 && (
            <section className="flex flex-col gap-2.5">
              <Heading level={4} as="h3" className={sheetSectionLabelClass}>
                Achievements
              </Heading>
              <ul className={sheetGroupClass}>
                {achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex h-14 items-center gap-3 px-3.5"
                  >
                    <span
                      aria-hidden
                      className="grid size-8 shrink-0 place-items-center rounded-sm bg-chart-4/15 text-chart-4 [&_svg]:size-[18px]!"
                    >
                      <TrophyIcon weight="fill" />
                    </span>
                    <Text as="span" className="text-content-foreground">
                      {achievement}
                    </Text>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {links.length > 0 && (
            <section className="flex flex-col gap-2.5">
              <Heading level={4} as="h3" className={sheetSectionLabelClass}>
                Links
              </Heading>
              <div role="list" className={sheetGroupClass}>
                {links.map((link) => (
                  <DrawerClose key={link.id} asChild>
                    <Item
                      asChild
                      role="listitem"
                      variant="cell"
                      className="gap-3 py-2.5"
                    >
                      <Link to={link.to}>
                        <ItemMedia
                          data-round={link.round}
                          variant="tile"
                          className="size-9"
                        >
                          {link.image && <img src={link.image} alt="" />}
                        </ItemMedia>
                        <ItemContent className="min-w-0 gap-0.5">
                          <RowTitle className="truncate">{link.label}</RowTitle>
                          <Text
                            as="span"
                            variant="small"
                            className="truncate text-subtle-foreground"
                          >
                            {link.meta}
                          </Text>
                        </ItemContent>
                        <ItemActions>
                          <CaretRightIcon
                            weight="bold"
                            className="size-4 text-subtle-foreground"
                          />
                        </ItemActions>
                      </Link>
                    </Item>
                  </DrawerClose>
                ))}
              </div>
            </section>
          )}

          <div className={sheetGroupClass}>
            <Button variant="ghost" onClick={onShare} className={sheetRowClass}>
              <span aria-hidden className={sheetRowTileClass}>
                <ShareFatIcon weight="fill" />
              </span>
              Share
            </Button>
          </div>
          {following && (
            <div className={sheetGroupClass}>
              <Button
                variant="ghost"
                onClick={onUnfollow}
                className={sheetRowDestructiveClass}
              >
                <span aria-hidden className={sheetRowTileDestructiveClass}>
                  <UserMinusIcon weight="fill" />
                </span>
                Unfollow
              </Button>
            </div>
          )}
        </div>

        {!following && (
          <DrawerFooter className={sheetScrollFooterClass}>
            <Button onClick={onFollow}>
              <PlusIcon weight="bold" data-icon="inline-start" />
              Follow
            </Button>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
}
