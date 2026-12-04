import { Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { CarouselItem } from "@/components/ui/carousel";
import { Rail } from "@/shared/ui/Rail";
import { FollowButton } from "@/shared/ui/FollowButton";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import type { ReasonCardsProps } from "./ReasonCards.types";
import { EntityThumb } from "@/shared/ui/EntityThumb";

/**
 * "Because you follow <team>" (PD-24, E3-14): large cards, artwork on top,
 * the title, a reason line and Follow. With no follows the same block reads
 * "Start with a team" and lists popular teams (PD-24 update). The card
 * opens the show or team page; Follow works in place.
 */
export function ReasonCards({ title, cards }: ReasonCardsProps) {
  return (
    <section>
      <SectionHeader title={title} />
      <Rail label={title} className="mt-3">
        {cards.map((card) => (
          <CarouselItem key={card.id} variant="rail">
            <Card asChild variant="pressable" className="w-[188px] p-2.5">
              <article>
                <Link
                  to={card.to}
                  aria-label={card.title}
                  className="absolute inset-0 z-0"
                />
                {card.image ? (
                  <img
                    src={card.image}
                    alt=""
                    className={`pointer-events-none aspect-square w-full object-cover ${
                      card.kind === "team" ? "rounded-lg" : "rounded-sm"
                    }`}
                  />
                ) : (
                  <span className="pointer-events-none grid aspect-square w-full place-items-center rounded-lg bg-fill-soft">
                    <EntityThumb
                      kind="team"
                      monogram={card.monogram}
                      size="xl"
                    />
                  </span>
                )}
                <RowTitle className="pointer-events-none mt-2.5 truncate">
                  {card.title}
                </RowTitle>
                <Text
                  as="div"
                  variant="small"
                  className="pointer-events-none mt-0.5 line-clamp-2 min-h-9 text-subtle-foreground"
                >
                  {card.reason}
                </Text>
                <div className="relative z-10 mt-2.5">
                  <FollowButton
                    variant="pill"
                    following={card.following}
                    name={card.title}
                    onFollow={card.onFollow}
                    onUnfollowRequest={card.onUnfollowRequest}
                  />
                </div>
              </article>
            </Card>
          </CarouselItem>
        ))}
      </Rail>
    </section>
  );
}
