import { CheckIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "@/components/ui/empty";
import { SearchField } from "@/shared/ui/SearchField";
import { Monogram } from "@/shared/ui/Monogram";
import { Text } from "@/shared/ui/typography";
import type { OnboardingTeamPickerProps } from "./OnboardingTeamPicker.types";

/**
 * Teams step, under the deck (PD-30): search by city or nickname, then the
 * crests of the chosen leagues. A picked crest gets a ring and a check; the
 * screen flies it into the deck. The list scrolls with the step: the deck
 * folds to make room and the search stays pinned right under it.
 */
export function OnboardingTeamPicker({
  query,
  onQueryChange,
  onSearchFocus,
  onSearchBlur,
  onCrestPress,
  groups,
  emptyLabel,
}: OnboardingTeamPickerProps) {
  return (
    <>
      <div
        className="focus-in-place sticky top-(--fold-h) z-20 px-4 pb-3"
        onFocus={onSearchFocus}
        onBlur={onSearchBlur}
      >
        <SearchField
          value={query}
          onChange={onQueryChange}
          placeholder="Search teams or cities"
        />
      </div>
      <div className="mask-t-from-[calc(100%-var(--cut)-20px)] mask-t-to-[calc(100%-var(--cut))] px-4 pb-28">
        {emptyLabel ? (
          <Empty className="gap-3 py-6">
            <EmptyHeader>
              <EmptyMedia variant="circle" className="size-12">
                <MagnifyingGlassIcon weight="bold" className="size-6" />
              </EmptyMedia>
              <EmptyDescription>{emptyLabel}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          groups.map((group) => (
            <section key={group.id} className="mb-3">
              {group.label && (
                <Text variant="small" className="mb-1 text-subtle-foreground">
                  {group.label}
                </Text>
              )}
              <div className="grid grid-cols-4 gap-x-2 gap-y-1">
                {group.crests.map((crest) => (
                  <Button
                    key={crest.id}
                    variant="plain"
                    size="stack"
                    aria-pressed={crest.picked}
                    data-picked={crest.picked}
                    onMouseDown={onCrestPress}
                    onClick={crest.onPick}
                    className="group/crest py-2"
                  >
                    <span className="relative">
                      <Avatar data-crest="" variant="pick" className="size-14">
                        {crest.logo && <AvatarImage src={crest.logo} alt="" />}
                        <AvatarFallback>
                          <Monogram>{crest.monogram}</Monogram>
                        </AvatarFallback>
                      </Avatar>
                      <span className="absolute -right-1 -bottom-1 grid size-5 scale-50 place-items-center rounded-full bg-foreground text-background opacity-0 transition-[opacity,scale] duration-200 group-data-[picked=true]/crest:scale-100 group-data-[picked=true]/crest:opacity-100">
                        <CheckIcon weight="bold" className="size-3" />
                      </span>
                    </span>
                    <Text
                      as="span"
                      variant="small"
                      className="w-full truncate text-center group-data-[picked=true]/crest:text-foreground"
                    >
                      {crest.shortName}
                    </Text>
                  </Button>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </>
  );
}
