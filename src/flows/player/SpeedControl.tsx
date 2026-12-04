import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useSpeedControl } from "./useSpeedControl";

/**
 * Playback speed (E3-4, PD-14, PD-17): a round button showing the current
 * speed. Tap opens a vertical pill list where the current value stays in the
 * button's place (Select variant `pill`); picking a value closes it.
 * `inline` shows every speed in one row instead: in full-screen video the
 * picture is turned, and a list would open upright, away from the button.
 */
export function SpeedControl({
  speed,
  speeds,
  onChange,
  inline = false,
}: {
  speed: number;
  speeds: number[];
  onChange: (speed: number) => void;
  inline?: boolean;
}) {
  const control = useSpeedControl({ speed, speeds, onChange });
  return inline ? (
    <ToggleGroup
      type="single"
      variant="glass-dark"
      aria-label="Playback speed"
      value={control.value}
      onValueChange={control.onValueChange}
      className="shrink-0"
    >
      {control.options.map((option) => (
        <ToggleGroupItem key={option.value} value={option.value}>
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ) : (
    <Select value={control.value} onValueChange={control.onValueChange}>
      <SelectTrigger variant="pill" aria-label="Playback speed">
        <SelectValue />
      </SelectTrigger>
      <SelectContent variant="pill">
        {control.options.map((option) => (
          <SelectItem key={option.value} variant="pill" value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
