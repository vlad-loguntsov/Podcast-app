import { useId } from "react";

/** Ties the row label to its switch and reports which setting changed. */
export function useSettingsSwitchRow({
  id,
  onToggle,
}: {
  id: string;
  onToggle: (id: string, checked: boolean) => void;
}) {
  const switchId = useId();
  const onCheckedChange = (checked: boolean) => onToggle(id, checked);
  return { switchId, onCheckedChange };
}
