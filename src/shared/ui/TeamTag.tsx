import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import type { TeamTagData } from "./TeamTag.types";
import { Caption } from "./Caption";
import { EntityThumb } from "./EntityThumb";

/**
 * Small pill with a round avatar (team logo, or an icon for a topic) and a
 * name (hi-fi .tm: 20px high, 16px avatar, soft fill). A team tag links to
 * /teams/:id; league and topic tags are plain (no link). The avatar is
 * EntityThumb size `tag` (D10).
 */
export function TeamTag({ name, logo, icon: TopicIcon, teamId }: TeamTagData) {
  return (
    <Badge
      asChild
      variant="soft"
      className="pointer-events-auto relative z-10 h-5 shrink-0 gap-[5px] py-0 pr-2 pl-0.5"
    >
      {teamId ? (
        <Link to={`/teams/${teamId}`}>
          <EntityThumb kind="team" src={logo} size="tag" />
          <Caption>{name}</Caption>
        </Link>
      ) : (
        <span>
          {logo ? (
            <EntityThumb kind="team" src={logo} size="tag" />
          ) : (
            <EntityThumb kind="topic" icon={TopicIcon} size="tag" />
          )}
          <Caption>{name}</Caption>
        </span>
      )}
    </Badge>
  );
}
