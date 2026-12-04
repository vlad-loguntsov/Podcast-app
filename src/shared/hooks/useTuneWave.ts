import { useState } from "react";
import { toast } from "sonner";
import type { DeckEpisode } from "@/shared/ui/Deck.types";
import type { TuneWaveSheetProps } from "@/shared/ui/TuneWaveSheet.types";
import {
  LENGTH_OPTIONS,
  MIX_OPTIONS,
  defaultTuning,
  isDefaultTuning,
  lengthLabel,
  mixLabel,
  offSummary,
  pickWave,
  type WaveChip,
  type WaveLength,
  type WaveMix,
  type WaveSource,
  type WaveTuning,
} from "@/shared/ui/waveTuning";

const formatTotal = (seconds: number) => {
  const minutes = Math.round(seconds / 60);
  const wholeH = Math.floor(minutes / 60);
  return wholeH ? `${wholeH} h ${minutes % 60} min` : `${minutes} min`;
};

type TuneOptions = {
  /** play = Home (Play wave plays it); save = Settings → Preferences. */
  action: "play" | "save";
  /** After Play wave or Save, with the wave's new episodes. */
  onSaved?: (episodes: DeckEpisode[]) => void;
  onAllPreferences?: () => void;
};

/**
 * "Tune your wave" (PD-7): teams and topics on or off, the mix (news or deep
 * dives) and episode length, with a live preview. The tuning is remembered
 * (PO 2026-12-03): the sheet opens on the saved tuning, and Play wave (Home)
 * or Save (Preferences) keeps the new one; closing otherwise drops the
 * draft. The same tuning shows in Settings → Preferences → Your wave.
 * Storage is the developer's: here it lives for the page (PD-27), starting
 * from the mock's saved tuning.
 */
export function useTuneWave(
  source: WaveSource,
  { action, onSaved, onAllPreferences }: TuneOptions,
) {
  const [open, setOpen] = useState(false);
  // Saved tuning by source, so another preview state starts from its own mock.
  const [savedState, setSavedState] = useState({
    source,
    tuning: source.saved,
  });
  const saved = savedState.source === source ? savedState.tuning : source.saved;
  const [draft, setDraft] = useState<WaveTuning>(saved);

  const picked = pickWave(source.pool, draft);
  const total = picked.reduce(
    (sum, episode) => sum + episode.durationSeconds,
    0,
  );

  const item = (chip: WaveChip) => ({
    ...chip,
    checked: !draft.off.includes(chip.id),
    onToggle: (checked: boolean) =>
      setDraft((current) => ({
        ...current,
        off: checked
          ? current.off.filter((id) => id !== chip.id)
          : [...current.off, chip.id],
      })),
  });

  const openSheet = () => {
    setDraft(saved);
    setOpen(true);
  };

  const save = () => {
    setSavedState({ source, tuning: draft });
    onSaved?.(picked);
    setOpen(false);
    toast(action === "play" ? "Your wave is updated" : "Your wave is saved");
  };

  const sheet: TuneWaveSheetProps = {
    open,
    onOpenChange: setOpen,
    cover: source.cover,
    title: source.title,
    summary: picked.length
      ? `${picked.length} ${picked.length === 1 ? "episode" : "episodes"} · ${formatTotal(total)}`
      : "Nothing to play",
    teams: source.teams.map(item),
    topics: source.topics.map(item),
    mix: draft.mix,
    mixOptions: MIX_OPTIONS,
    onMixChange: (value: string) => {
      if (value) setDraft((current) => ({ ...current, mix: value as WaveMix }));
    },
    length: draft.length,
    lengthOptions: LENGTH_OPTIONS,
    onLengthChange: (value: string) => {
      if (value)
        setDraft((current) => ({ ...current, length: value as WaveLength }));
    },
    preview: picked.map((episode, i) => ({
      id: episode.id,
      position: String(i + 1),
      title: episode.title,
      meta: `${episode.showName} · ${episode.duration}`,
      artwork: episode.artwork,
      kind: episode.kind === "analysis" ? "Deep dive" : "News",
    })),
    canPlay: picked.length > 0,
    onPlay: save,
    onReset: () => setDraft(defaultTuning),
    changed: !isDefaultTuning(draft),
    action,
    onAllPreferences,
  };

  /** The saved tuning in words (Settings → Preferences → Your wave). */
  const summary = {
    teamsAndTopics: offSummary(saved, [...source.teams, ...source.topics]),
    mix: mixLabel(saved.mix),
    length: lengthLabel(saved.length),
  };

  return { sheet, openSheet, summary };
}
