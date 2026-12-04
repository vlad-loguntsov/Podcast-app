import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { EntityThumbProps } from "./EntityThumb.types";
import {
  entityThumbIconClass,
  entityThumbShapeClass,
  entityThumbShowsMonogram,
  entityThumbSizeClass,
  entityTopicShapeClass,
} from "./entityThumbClasses";
import { Monogram } from "./Monogram";

/**
 * Entity thumb (D10): the picture of a team, league, host, city, show,
 * episode or topic, wherever it appears in a row, a chip, a tag or a crest.
 * The kind decides the shape (round for teams, leagues, people and cities;
 * 7px square for shows and episodes; a topic is an icon tile, round inside a
 * pill and a 7px square in a row). Without a picture the fallback shows the
 * icon or the monogram on the one avatar fill (`fill-soft`, the Avatar
 * default); over imagery (`surface="imagery"`) it sits on dark glass with
 * the hairline. Built on Avatar, so a broken image falls back on its own.
 */
export function EntityThumb({
  kind,
  src,
  monogram,
  icon: FallbackIcon,
  size = "md",
  surface = "page",
  className,
}: EntityThumbProps) {
  return (
    <Avatar
      data-slot="entity-thumb"
      data-kind={kind}
      variant={surface === "imagery" ? "glass" : "default"}
      className={`shrink-0 after:hidden ${entityThumbSizeClass[size]} ${
        kind === "topic"
          ? entityTopicShapeClass[size]
          : entityThumbShapeClass[kind]
      } ${className ?? ""}`}
    >
      {src && (
        <AvatarImage
          src={src}
          alt=""
          className={
            kind === "topic"
              ? entityTopicShapeClass[size]
              : entityThumbShapeClass[kind]
          }
        />
      )}
      <AvatarFallback
        className={
          kind === "topic"
            ? entityTopicShapeClass[size]
            : entityThumbShapeClass[kind]
        }
      >
        {FallbackIcon ? (
          <FallbackIcon weight="fill" className={entityThumbIconClass[size]} />
        ) : entityThumbShowsMonogram[size] && monogram ? (
          <Monogram>{monogram}</Monogram>
        ) : null}
      </AvatarFallback>
    </Avatar>
  );
}
