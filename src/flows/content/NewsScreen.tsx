import { AppScreen } from "@/shared/ui/AppScreen";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { ErrorState } from "@/shared/ui/ErrorState";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { Heading, Text } from "@/shared/ui/typography";
import { ContentSkeleton } from "./ContentSkeleton";
import { ContentTopBar } from "./ContentTopBar";
import { useNewsScreen } from "./useNewsScreen";
import { useNewsScreenData } from "./useNewsScreenData";
import { MetaLine } from "@/shared/ui/MetaLine";
import { TopBarTitle } from "@/shared/ui/TopBarTitle";

export default function NewsScreen() {
  const data = useNewsScreenData();
  const ui = useNewsScreen(data);
  return (
    <AppScreen
      miniPlayer={
        <MiniPlayer
          episode={ui.mini.episode}
          playing={ui.mini.playing}
          progress={ui.mini.progress}
          onToggle={ui.mini.onToggle}
        />
      }
    >
      <ContentTopBar
        compact={ui.compact}
        overImage={ui.overImage}
        onBack={ui.onBack}
        menu={ui.menu}
        title={<TopBarTitle>{data.article.headline}</TopBarTitle>}
      />

      {data.status === "loading" ? (
        <ContentSkeleton shape="news" />
      ) : data.status === "error" ? (
        <div className="px-4 pt-24">
          <ErrorState title={data.errorTitle} onRetry={ui.onRetry} />
        </div>
      ) : (
        <>
          {/* PO: the header image sits in a rounded card a little wider than the text column, not full-bleed. */}
          <div className="h-14" />
          {data.article.image && (
            <div className="px-2 pt-1">
              <img
                src={data.article.image}
                alt=""
                className="aspect-video w-full rounded-xl bg-fill-soft object-cover"
              />
            </div>
          )}

          <article className="px-4 pt-4">
            <Heading level={2} as="h1">
              {data.article.headline}
            </Heading>
            <MetaLine
              tag={data.article.tag}
              source={`News · ${data.article.readTime}`}
              time={data.article.time}
              className="mt-3"
            />
            <div className="mt-5 flex flex-col gap-4">
              {data.article.body.map((paragraph) => (
                <Text key={paragraph}>{paragraph}</Text>
              ))}
            </div>
          </article>

          {ui.related.length > 0 && (
            <section aria-label="Related episodes" className="mt-10 px-4">
              <SectionHeader title="Listen to the breakdown" />
              <div className="mt-1 flex flex-col">
                {ui.related.map((episode) => (
                  <EpisodeRow key={episode.id} {...episode} />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      <EpisodeActionsSheet {...ui.episodeSheet} />
    </AppScreen>
  );
}
