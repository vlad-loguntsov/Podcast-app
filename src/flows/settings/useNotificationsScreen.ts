import { useState } from "react";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import { useGoBack } from "@/shared/hooks/useGoBack";
import {
  useMiniPlayback,
  type PlaybackState,
} from "@/shared/hooks/useMiniPlayback";

type NotificationSwitch = {
  id: string;
  label: string;
  description: string;
  on: boolean;
};

/** Notification switches apply at once; there is no Save. */
export function useNotificationsScreen({
  settings: initialSettings,
  nowPlaying,
}: {
  settings: NotificationSwitch[];
  nowPlaying: PlaybackState;
}) {
  useDarkFirst();
  const goBack = useGoBack("/settings");
  const { mini } = useMiniPlayback(nowPlaying);
  const [changes, setChanges] = useState<Record<string, boolean>>({});

  const settings = initialSettings.map((setting) => ({
    ...setting,
    on: changes[setting.id] ?? setting.on,
  }));
  const toggle = (id: string, checked: boolean) =>
    setChanges((current) => ({ ...current, [id]: checked }));

  return { settings, toggle, goBack, mini };
}
