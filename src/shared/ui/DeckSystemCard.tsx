import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  deckFanClasses,
  deckMonogramClasses,
  deckScatterClasses,
} from "./deckArt";
import type { DeckSystemCardData } from "./Deck.types";
import { Heading, Text } from "./typography";

/**
 * Content of a system deck card (hi-fi .fn-body): no cover and no outline, a
 * centred piece of art, the title and a subtitle. Continue listening shows a
 * fan of the three latest unfinished episodes with their progress; Find more
 * teams shows a scatter of club logos (monograms for clubs without one).
 */
export function DeckSystemCard({ card }: { card: DeckSystemCardData }) {
  return (
    <div className="absolute inset-2.5 flex flex-col items-center justify-center rounded-sm bg-radial-[70%_55%_at_50%_40%] from-foreground/7 to-transparent px-[18px] text-center [filter:var(--dim,none)]">
      {card.fan && (
        <div className="relative h-[118px] w-[200px]">
          {card.fan.map((item, i) => (
            <div
              key={item.image}
              className={`absolute top-1.5 left-1/2 -ml-12 size-24 overflow-hidden rounded-lg shadow-thumb ring-1 ring-hairline ${deckFanClasses[i]}`}
            >
              <img
                src={item.image}
                alt=""
                draggable={false}
                className="size-full object-cover"
              />
              <Progress
                value={item.progress}
                aria-label="Listening progress"
                variant="imagery"
                size="sm"
                className="absolute inset-x-2 bottom-2 w-auto"
              />
            </div>
          ))}
        </div>
      )}
      {card.scatter && (
        <div className="relative h-[140px] w-[220px]">
          {card.scatter.map((item) => (
            <Avatar
              key={item.monogram}
              variant="raised"
              className={`absolute ${deckScatterClasses[item.slot]}`}
            >
              {item.logo && <AvatarImage src={item.logo} alt="" />}
              <AvatarFallback
                className={`text-foreground ${deckMonogramClasses[item.slot % 4]}`}
              >
                {item.monogram}
              </AvatarFallback>
            </Avatar>
          ))}
        </div>
      )}
      <Heading level={3} as="div" className="mt-4">
        {card.title}
      </Heading>
      <Text variant="small" className="mt-1">
        {card.subtitle}
      </Text>
    </div>
  );
}
