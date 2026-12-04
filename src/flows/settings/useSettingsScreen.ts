import { useState } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import {
  useMiniPlayback,
  type PlaybackState,
} from "@/shared/hooks/useMiniPlayback";
import { useRetry } from "@/flows/_shell/useRetry";

const PICTURE_PATH = "/settings/profile-picture";

/**
 * Settings tab behaviour. The profile photo sheet has its own address
 * (/settings/profile-picture): the sheet is open while that route is shown.
 */
export function useSettingsScreen({
  avatar,
  samplePhoto,
  nowPlaying,
}: {
  avatar?: string;
  samplePhoto: string;
  nowPlaying: PlaybackState;
}) {
  useDarkFirst();
  const navigate = useNavigate();
  const pathname = useLocation({ select: (location) => location.pathname });
  const { mini } = useMiniPlayback(nowPlaying);
  const retry = useRetry();

  // undefined = show the photo from data; null = removed in this session.
  const [photoOverride, setPhotoOverride] = useState<string | null>();
  const [logOutOpen, setLogOutOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [streakOpen, setStreakOpen] = useState(false);

  const currentAvatar =
    photoOverride === undefined ? avatar : (photoOverride ?? undefined);
  const pictureOpen = pathname.startsWith(PICTURE_PATH);

  const openPicture = () => void navigate({ to: PICTURE_PATH });
  const onPictureOpenChange = (open: boolean) => {
    if (!open) void navigate({ to: "/settings", replace: true });
  };
  const setPhoto = () => {
    setPhotoOverride(samplePhoto);
    toast("Profile photo updated");
  };
  const removePhoto = () => {
    setPhotoOverride(null);
    toast("Profile photo removed");
  };

  const openStreak = () => setStreakOpen(true);
  const openLogOut = () => setLogOutOpen(true);
  const openDelete = () => setDeleteOpen(true);
  const goToWelcome = () => void navigate({ to: "/welcome" });
  // Streak sheet: today's episode lives in the wave, so it opens Home.
  const playToday = () => {
    setStreakOpen(false);
    void navigate({ to: "/home" });
  };

  return {
    currentAvatar,
    pictureOpen,
    openPicture,
    onPictureOpenChange,
    setPhoto,
    removePhoto,
    streakOpen,
    playToday,
    setStreakOpen,
    openStreak,
    logOutOpen,
    setLogOutOpen,
    openLogOut,
    deleteOpen,
    setDeleteOpen,
    openDelete,
    goToWelcome,
    mini,
    retry,
  };
}
