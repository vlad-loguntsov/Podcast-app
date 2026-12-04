import { VideoCameraIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CarouselItem } from "@/components/ui/carousel";
import { Rail } from "@/shared/ui/Rail";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import type { VideoRailItem } from "./VideoRail.types";

/**
 * New video episodes (PD-24): 16:9 thumbnails with the duration on the
 * frame, title and show under it. A thumbnail opens the episode page.
 */
export function VideoRail({ videos }: { videos: VideoRailItem[] }) {
  return (
    <section>
      <SectionHeader title="New video episodes" />
      <Rail label="New video episodes" className="mt-3">
        {videos.map((video) => (
          <CarouselItem key={video.id} variant="rail">
            <Card asChild variant="pressable" fill="none" className="w-[248px]">
              <Link to={`/episodes/${video.id}`}>
                <span className="relative block aspect-video overflow-hidden rounded-lg bg-fill-soft">
                  <img
                    src={video.poster}
                    alt=""
                    className="size-full object-cover"
                  />
                  <Badge
                    variant="glass-dark"
                    className="absolute right-2 bottom-2"
                  >
                    <VideoCameraIcon weight="fill" data-icon="inline-start" />
                    {video.duration}
                  </Badge>
                </span>
                <RowTitle as="span" className="mt-2 line-clamp-2">
                  {video.title}
                </RowTitle>
                <Text
                  as="span"
                  variant="small"
                  className="mt-0.5 truncate text-subtle-foreground"
                >
                  {video.showName}
                </Text>
              </Link>
            </Card>
          </CarouselItem>
        ))}
      </Rail>
    </section>
  );
}
