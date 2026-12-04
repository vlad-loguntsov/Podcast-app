import { Button } from "@/components/ui/button";
import type { TopBarButtonProps } from "./TopBarButton.types";

/**
 * Top bar button (D11): Back, ⋯, close and mute in every top bar. One size
 * (Button size `bar`: 40px circle, 22px icon) and one press (press-control).
 * `glass` floats over imagery, `plain` sits on a bar or on the page. Pass the
 * Phosphor icon as the child (bold for chevrons and dots, D3) and an
 * `aria-label`. Works as a DropdownMenuTrigger child (`asChild`).
 * `className` may only place it (margin, shrink, pointer events).
 */
export function TopBarButton({
  variant = "plain",
  className,
  ...props
}: TopBarButtonProps) {
  return (
    <Button
      data-slot="top-bar-button"
      variant={variant}
      size="bar"
      className={className}
      {...props}
    />
  );
}
