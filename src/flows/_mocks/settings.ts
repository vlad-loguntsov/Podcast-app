// Mock data for the Settings flow (T-016). Fictional people and teams only.
// Every map is keyed by preview state; routes.tsx lists the keys in the DevBar.

import {
  categories,
  leagues,
  miniNowPlaying,
  profile,
  shows,
  teams,
} from "./catalog";
import { demoContent } from "./demoContent";
import type { StreakSheetData } from "@/shared/ui/StreakSheet.types";
import type { WaveSource } from "@/shared/ui/waveTuning";
import { currentStreak, streakDays } from "./streak";
import { curatedWaveSource, waveSource } from "./wave";

export type SettingsStatus = "ready" | "loading" | "error";

/** What every Settings page passes to its mini-player (PD-27: simulated). */
export const settingsNowPlaying = miniNowPlaying();

// ── /settings ──

export type SettingsProfile = {
  name: string;
  initials: string;
  email: string;
  /** Photo URL; without one the avatar shows the initials. */
  avatar?: string;
};

export type SettingsData = {
  status: SettingsStatus;
  profile: SettingsProfile;
  /** Photo the simulated "Choose from library" / "Take photo" puts in. */
  samplePhoto: string;
  version: string;
  streakDays: number;
  /** The same streak as Home and Browse (PO 2026-12-03). */
  streak: StreakSheetData;
};

const settingsBase: SettingsData = {
  status: "ready",
  profile: demoContent.profile,
  samplePhoto: demoContent.profile.avatar,
  version: "1.0.0 (42)",
  streakDays,
  streak: currentStreak,
};

export const settingsMocks: Record<string, SettingsData> = {
  default: settingsBase,
  "no-avatar": { ...settingsBase, profile: { ...profile } },
  loading: { ...settingsBase, status: "loading" },
  error: { ...settingsBase, status: "error" },
};

// ── /settings/preferences ──

export type PreferenceItem = {
  id: string;
  name: string;
  /** Second line: league, team or what the topic covers. */
  detail: string;
  /** Round picture (team logo, show cover); topics use `icon`. */
  image?: string;
  /** Letter shown when there is no picture. */
  monogram: string;
  /** Phosphor icon name for topics, e.g. "Microphone". */
  icon?: string;
  following: boolean;
};

export type PreferencesData = {
  status: SettingsStatus;
  teams: PreferenceItem[];
  shows: PreferenceItem[];
  topics: PreferenceItem[];
  /**
   * Your wave: the same tuning Home's Tune sheet keeps (PO 2026-12-03).
   * The rows open that sheet with Save.
   */
  wave: WaveSource;
};

const followedTopicIds = ["daily", "film"];

const byFollowing = (left: PreferenceItem, right: PreferenceItem) =>
  Number(right.following) - Number(left.following);

const teamItems: PreferenceItem[] = teams
  .map((team) => ({
    id: team.id,
    name: team.name,
    detail: leagues[0].name,
    image: team.logo,
    monogram: team.monogram,
    following: team.followed,
  }))
  .sort(byFollowing);

const showItems: PreferenceItem[] = shows
  .map((show) => ({
    id: show.id,
    name: show.title,
    detail: show.teamId
      ? (teams.find((team) => team.id === show.teamId)?.name ?? "")
      : "League-wide",
    image: show.cover,
    monogram: show.title.charAt(0),
    following: show.followed,
  }))
  .sort(byFollowing);

const topicItems: PreferenceItem[] = categories
  .map((category) => ({
    id: category.id,
    name: category.name,
    detail: "Episodes and shorts on this topic",
    icon: category.icon,
    monogram: category.name.charAt(0),
    following: followedTopicIds.includes(category.id),
  }))
  .sort(byFollowing);

const allOff = (items: PreferenceItem[]) =>
  items.map((item) => ({ ...item, following: false }));

const preferencesBase: PreferencesData = {
  status: "ready",
  teams: teamItems,
  shows: showItems,
  topics: topicItems,
  wave: waveSource,
};

export const preferencesMocks: Record<string, PreferencesData> = {
  default: preferencesBase,
  empty: {
    status: "ready",
    teams: allOff(teamItems),
    shows: allOff(showItems),
    topics: allOff(topicItems),
    wave: curatedWaveSource,
  },
  loading: { ...preferencesBase, status: "loading" },
  error: { ...preferencesBase, status: "error" },
};

// ── /settings/notifications (same three toggles as onboarding, PD-29) ──

export type NotificationSetting = {
  id: "new-episodes" | "game-day" | "breaking-news";
  label: string;
  description: string;
  on: boolean;
};

export type NotificationsData = { settings: NotificationSetting[] };

export const notificationsMocks: Record<string, NotificationsData> = {
  default: {
    settings: [
      {
        id: "new-episodes",
        label: "New episodes from your teams",
        description: "When a show you follow posts an episode",
        on: true,
      },
      {
        id: "game-day",
        label: "Game day and playoffs",
        description:
          "Previews before kickoff and reaction after the final whistle",
        on: true,
      },
      {
        id: "breaking-news",
        label: "Breaking news (trades, injuries)",
        description: "Big moves for the teams you follow, as they happen",
        on: false,
      },
    ],
  },
};

// ── /settings/change-password ──

export type ChangePasswordData = {
  /** Simulates the server's answer: false = the current password is wrong. */
  currentPasswordAccepted: boolean;
  /** Prefill for reviewing the error state in the DevBar. */
  prefill?: { current: string; next: string };
};

export const changePasswordMocks: Record<string, ChangePasswordData> = {
  default: { currentPasswordAccepted: true },
  error: {
    currentPasswordAccepted: false,
    prefill: { current: "goals2024", next: "Stadium-Gate26" },
  },
};

// ── /settings/support ──

export type FaqItem = { id: string; question: string; answer: string };

export type SupportData = { email: string; faq: FaqItem[] };

export const supportMocks: Record<string, SupportData> = {
  default: {
    email: "support@example.com",
    faq: [
      {
        id: "follow",
        question: "How do I follow a team or a show?",
        answer:
          "Open the team or show page and tap Follow. You can also turn teams, shows and topics on or off in Settings, under Your teams and topics.",
      },
      {
        id: "streak",
        question: "How does my streak count?",
        answer:
          "Each day you play at least 90% of an episode adds a day to your streak. One missed day a week is a rest day and keeps it going; miss another and it starts again.",
      },
      {
        id: "offline",
        question: "Can I listen without a connection?",
        answer:
          "Not yet. Episodes play over the internet. Downloads are on our list.",
      },
      {
        id: "notifications",
        question: "Why am I not getting notifications?",
        answer:
          "Check Settings, then Notifications, and make sure notifications for this app are allowed in your phone's settings.",
      },
      {
        id: "delete",
        question: "How do I delete my account?",
        answer:
          "Go to Settings and tap Delete account at the very bottom. Your follows, history and profile are deleted for good.",
      },
    ],
  },
};

// ── /settings/about ──

export type AboutData = {
  appName: string;
  tagline: string;
  version: string;
  credits: string;
};

export const aboutMocks: Record<string, AboutData> = {
  default: {
    appName: "Podcast App",
    tagline: "Your teams. Every day.",
    version: "1.0.0 (42)",
    credits:
      "Made by a small team of fans and designers. Photos and video are licensed stock.",
  },
};
