// Previews of components local to one flow, for those that need only a few
// props. The rest need their screen's state and are listed without a preview.
// Heading and Text are here too: they have no Project story.
import { createElement, type ReactElement } from "react";
import { ClockIcon, GearIcon, HeartIcon } from "@phosphor-icons/react";
import { AuthTopBar } from "@/flows/auth/AuthTopBar";
import { CheckInboxPanel } from "@/flows/auth/CheckInboxPanel";
import { FormAlert } from "@/flows/auth/FormAlert";
import { BrowseSkeleton } from "@/flows/browse/BrowseSkeleton";
import { CityChips } from "@/flows/browse/CityChips";
import { FeaturedBanner } from "@/flows/browse/FeaturedBanner";
import { ReasonCards } from "@/flows/browse/ReasonCards";
import { RecentSearches } from "@/flows/browse/RecentSearches";
import { SearchBar } from "@/flows/browse/SearchBar";
import { SearchFilters } from "@/flows/browse/SearchFilters";
import { SearchResultRow } from "@/flows/browse/SearchResultRow";
import { TileEntityRow } from "@/flows/browse/TileEntityRow";
import { TileHeader } from "@/flows/browse/TileHeader";
import { TileRail } from "@/flows/browse/TileRail";
import { TileSkeleton } from "@/flows/browse/TileSkeleton";
import { TopResultCard } from "@/flows/browse/TopResultCard";
import { TopShowsList } from "@/flows/browse/TopShowsList";
import { VideoRail } from "@/flows/browse/VideoRail";
import { ContentSkeleton } from "@/flows/content/ContentSkeleton";
import { ShowTile } from "@/flows/content/ShowTile";
import { TeamMixPlate } from "@/flows/content/TeamMixPlate";
import { HomeDeckSkeleton } from "@/flows/home/HomeDeckSkeleton";
import { HomeNewsSlider } from "@/flows/home/HomeNewsSlider";
import { HomeTagBar } from "@/flows/home/HomeTagBar";
import { FollowRow } from "@/flows/library/FollowRow";
import { LibraryPinnedRow } from "@/flows/library/LibraryPinnedRow";
import { LibrarySkeleton } from "@/flows/library/LibrarySkeleton";
import { OnboardingAlerts } from "@/flows/onboarding/OnboardingAlerts";
import { OnboardingShowChips } from "@/flows/onboarding/OnboardingShowChips";
import { OnboardingTeamPicker } from "@/flows/onboarding/OnboardingTeamPicker";
import { OnboardingTopBar } from "@/flows/onboarding/OnboardingTopBar";
import { PlayerArtwork } from "@/flows/player/PlayerArtwork";
import { PlayerControls } from "@/flows/player/PlayerControls";
import { PlayerNotice } from "@/flows/player/PlayerNotice";
import { PlayerTitle } from "@/flows/player/PlayerTitle";
import { PlayerTopBar } from "@/flows/player/PlayerTopBar";
import { QueueRow } from "@/flows/player/QueueRow";
import { SeekBar } from "@/flows/player/SeekBar";
import { SpeedControl } from "@/flows/player/SpeedControl";
import { CuratedPicksNote } from "@/flows/settings/CuratedPicksNote";
import { ProfileBlock } from "@/flows/settings/ProfileBlock";
import { SettingsGroup } from "@/flows/settings/SettingsGroup";
import { SettingsLinkRow } from "@/flows/settings/SettingsLinkRow";
import { SettingsSkeleton } from "@/flows/settings/SettingsSkeleton";
import { SettingsSwitchRow } from "@/flows/settings/SettingsSwitchRow";
import { ShareButton } from "@/flows/settings/ShareButton";
import { ShortFollowButton } from "@/flows/shorts/ShortFollowButton";
import { Heading, Text } from "@/shared/ui/typography";
import type { ComponentSamples } from "./componentsSamples";

const noop = () => {};
const follow = { following: false, onFollow: noop, onUnfollowRequest: noop };
const speed = { speed: 1, speeds: [0.75, 1, 1.25, 1.5, 2] };

const settingsRow = createElement(SettingsLinkRow, {
  icon: GearIcon,
  label: "Preferences",
  to: "/settings/preferences",
});

const resultOf = ({ team }: ComponentSamples) => ({
  id: team.id,
  kind: "team" as const,
  title: team.name,
  label: "Team · Coastal Pro League",
  image: team.logo,
  monogram: team.monogram,
  to: "/teams/hawks",
});

/** The sample data comes from the story, as in every Project story. */
export function flowPreviews(
  samples: ComponentSamples,
): Record<string, ReactElement | undefined> {
  const { browse, team, show, episode } = samples;
  const result = resultOf(samples);
  return {
    "Heading, Text": createElement(
      "div",
      { className: "flex flex-col gap-2" },
      createElement(Heading, { level: 1 }, "Heading 1"),
      createElement(Heading, { level: 2 }, "Heading 2"),
      createElement(Heading, { level: 3 }, "Heading 3"),
      createElement(Heading, { level: 4 }, "Heading 4"),
      createElement(Text, null, "Text"),
      createElement(Text, { variant: "muted" }, "Text, muted"),
      createElement(Text, { variant: "small" }, "Text, small"),
    ),

    AuthTopBar: createElement(AuthTopBar, { onBack: noop }),
    CheckInboxPanel: createElement(CheckInboxPanel, {
      email: "fan@example.com",
      purpose: "verify your email",
      resending: false,
      resendFailed: false,
      coolingDown: false,
      resendLabel: "Resend email",
      otherLabel: "Change email",
      onOpenInbox: noop,
      onResend: noop,
      onOther: noop,
    }),
    FormAlert: createElement(FormAlert, { title: "Couldn't sign in" }),

    BrowseSkeleton: createElement(BrowseSkeleton),
    CityChips: createElement(CityChips, { cities: browse.cities }),
    FeaturedBanner: createElement(FeaturedBanner, {
      ...browse.featured,
      canPlay: true,
      playing: false,
    }),
    ReasonCards: createElement(ReasonCards, {
      title: browse.reasons.title,
      cards: browse.reasons.cards.map((card) => ({ ...card, ...follow })),
    }),
    RecentSearches: createElement(RecentSearches, {
      rows: [{ ...result, query: "Hawks", onSelect: noop, onRemove: noop }],
      onClearAll: noop,
    }),
    SearchBar: createElement(SearchBar, {
      searching: true,
      value: "Hawks",
      onChange: noop,
      onClear: noop,
      onCancel: noop,
    }),
    SearchFilters: createElement(SearchFilters, {
      chips: ["All", "Teams", "Shows"].map((label) => ({
        id: label,
        label,
        active: label === "All",
        onSelect: noop,
      })),
    }),
    SearchResultRow: createElement(SearchResultRow, result),
    TileEntityRow: createElement(TileEntityRow, {
      ...result,
      ...follow,
      meta: "Coastal Pro League",
    }),
    TileHeader: createElement(TileHeader, {
      title: "Coastal Pro League",
      subtitle: "8 teams",
      tone: "violet",
      onBack: noop,
    }),
    TileRail: createElement(TileRail, { tiles: browse.tiles }),
    TileSkeleton: createElement(TileSkeleton),
    TopResultCard: createElement(TopResultCard, {
      ...result,
      canPlay: true,
      playing: false,
    }),
    TopShowsList: createElement(TopShowsList, { shows: browse.topShows }),
    VideoRail: createElement(VideoRail, { videos: browse.videos }),

    ContentSkeleton: createElement(ContentSkeleton, { shape: "show" }),
    ShowTile: createElement(ShowTile, {
      ...follow,
      id: show.id,
      title: show.title,
      cover: show.cover,
      description: show.description,
      meta: "Daily · 3 episodes",
      layout: "large",
    }),
    TeamMixPlate: createElement(TeamMixPlate, {
      title: "Hawks mix",
      subtitle: "5 episodes",
      artwork: show.cover,
      active: false,
      playing: false,
      progress: 0,
      timeLeft: "48 min",
      onOpen: noop,
      onPlay: noop,
    }),

    HomeDeckSkeleton: createElement(HomeDeckSkeleton),
    HomeNewsSlider: createElement(HomeNewsSlider, {
      label: "News",
      news: samples.news,
    }),
    HomeTagBar: createElement(HomeTagBar, {
      tags: ["All", "Hawks", "League"].map((label) => ({
        id: label,
        label,
        active: label === "All",
        onSelect: noop,
      })),
    }),

    FollowRow: createElement(FollowRow, {
      ...result,
      name: team.name,
      meta: result.label,
      badge: { label: "3 new", tone: "new" },
      onMore: noop,
    }),
    LibraryPinnedRow: createElement(LibraryPinnedRow, {
      icon: ClockIcon,
      label: "Continue listening",
      summary: "4 episodes in progress",
      to: "/library/continue",
    }),
    LibrarySkeleton: createElement(LibrarySkeleton),

    OnboardingAlerts: createElement(OnboardingAlerts, {
      alerts: [
        {
          id: "catalog-alert",
          label: "New episodes",
          description: "From the shows you follow",
          on: true,
          onToggle: noop,
        },
      ],
    }),
    OnboardingShowChips: createElement(OnboardingShowChips, {
      title: "Hawks shows",
      hint: "Pick the ones you want to hear",
      chips: ["Hawks Daily", "Locker Talk"].map((title, i) => ({
        id: title,
        title,
        selected: i === 0,
        onToggle: noop,
      })),
    }),
    OnboardingTeamPicker: createElement(OnboardingTeamPicker, {
      query: "",
      onQueryChange: noop,
      onSearchFocus: noop,
      onSearchBlur: noop,
      onCrestPress: noop,
      groups: [
        {
          id: "catalog-teams",
          crests: samples.teams.map((crest, i) => ({
            ...crest,
            picked: i === 0,
            onPick: noop,
          })),
        },
      ],
    }),
    OnboardingTopBar: createElement(
      "div",
      { className: "h-6" },
      createElement(OnboardingTopBar, {
        step: 2,
        stepCount: 3,
        stepLabel: () => "Step 2 of 3",
        hidden: false,
        canGoBack: true,
        onBack: noop,
        onSkip: noop,
      }),
    ),

    PlayerArtwork: createElement(PlayerArtwork, {
      covers: samples.browse.topShows.map((item) => ({
        id: item.id,
        artwork: item.cover,
        title: item.title,
      })),
      index: 0,
      hasNext: true,
      hasPrevious: true,
      onNext: noop,
      onPrevious: noop,
    }),
    PlayerControls: createElement(PlayerControls, {
      playing: false,
      loading: false,
      accentClassName: "[--play-accent:var(--foreground)]",
      hasPrevious: true,
      hasNext: true,
      onPrevious: noop,
      onSkipBack: noop,
      onToggle: noop,
      onSkipForward: noop,
      onNext: noop,
    }),
    PlayerNotice: createElement(PlayerNotice, {
      tone: "error",
      title: "Couldn't play this episode",
      description: "Next one in 5 seconds",
      actionLabel: "Retry",
      onAction: noop,
    }),
    PlayerTitle: createElement(PlayerTitle, {
      ...follow,
      title: episode.title,
      showName: episode.showName,
      showId: show.id,
      tag: samples.teamTag,
    }),
    PlayerTopBar: createElement(PlayerTopBar, {
      mixName: "Your teams today",
      showId: show.id,
      episodeId: episode.id,
      onCollapse: noop,
      onShare: noop,
    }),
    QueueRow: createElement(QueueRow, {
      kind: "upcoming",
      title: episode.title,
      artwork: show.cover,
      meta: episode.showName,
      time: episode.time,
      onSelect: noop,
      onMore: noop,
    }),
    SeekBar: createElement(SeekBar, {
      ...speed,
      value: [420],
      max: 1440,
      elapsed: "7:00",
      remaining: "-17:00",
      onSeekChange: noop,
      onSeekCommit: noop,
      onSpeedChange: noop,
    }),
    SpeedControl: createElement(SpeedControl, { ...speed, onChange: noop }),

    CuratedPicksNote: createElement(CuratedPicksNote, { onBrowse: noop }),
    ProfileBlock: createElement(ProfileBlock, {
      name: "Alex Brooks",
      initials: "AB",
      email: "fan@example.com",
      onEditPhoto: noop,
    }),
    SettingsGroup: createElement(SettingsGroup, {
      title: "Listening",
      children: settingsRow,
    }),
    SettingsLinkRow: settingsRow,
    SettingsSkeleton: createElement(SettingsSkeleton),
    SettingsSwitchRow: createElement(SettingsSwitchRow, {
      id: "catalog-switch",
      label: "New episodes",
      media: createElement(HeartIcon, { weight: "fill", className: "size-5" }),
      checked: true,
      onToggle: noop,
    }),
    ShareButton: createElement(ShareButton, { onShare: noop }),

    ShortFollowButton: createElement(ShortFollowButton, {
      ...follow,
      name: "Hawks",
    }),
  };
}
