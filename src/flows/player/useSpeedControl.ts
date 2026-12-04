/** Speeds as Select and ToggleGroup options: string values, "1.5×" labels. */
export function useSpeedControl({
  speed,
  speeds,
  onChange,
}: {
  speed: number;
  speeds: number[];
  onChange: (speed: number) => void;
}) {
  return {
    value: String(speed),
    options: speeds.map((value) => ({
      value: String(value),
      label: `${value}×`,
    })),
    // Tapping the toggle that is on reports no value: the speed stays.
    onValueChange: (value: string) => {
      if (value) onChange(Number(value));
    },
  };
}
