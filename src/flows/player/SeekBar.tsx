import { Slider } from "@/components/ui/slider";
import { MetaTime } from "@/shared/ui/MetaTime";
import { Text } from "@/shared/ui/typography";
import { SpeedControl } from "./SpeedControl";

/**
 * Seek bar (E3-4): draggable, elapsed and remaining time under it, and the
 * round speed button closing the bar on the right (PD-17, option B).
 */
export function SeekBar({
  value,
  max,
  elapsed,
  remaining,
  speed,
  speeds,
  onSeekChange,
  onSeekCommit,
  onSpeedChange,
}: {
  /** Slider value in seconds, as a one-item array. */
  value: number[];
  max: number;
  elapsed: string;
  remaining: string;
  speed: number;
  speeds: number[];
  onSeekChange: (value: number[]) => void;
  onSeekCommit: (value: number[]) => void;
  onSpeedChange: (speed: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <Slider
          value={value}
          max={max}
          step={0.1}
          aria-label="Seek"
          onValueChange={onSeekChange}
          onValueCommit={onSeekCommit}
          className="flex-1 py-3"
        />
        <SpeedControl speed={speed} speeds={speeds} onChange={onSpeedChange} />
      </div>
      <Text
        as="div"
        variant="small"
        className="-mt-1 flex justify-between pr-12 text-subtle-foreground"
      >
        <MetaTime>{elapsed}</MetaTime>
        <MetaTime>{remaining}</MetaTime>
      </Text>
    </div>
  );
}
