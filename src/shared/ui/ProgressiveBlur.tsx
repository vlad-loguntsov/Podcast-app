/**
 * @custom Progressive blur behind top bars: stacked backdrop-blur layers with gradient masks; no shadcn component blurs progressively.
 * @approved Vlad Loguntsov 2026-12-03
 */
import type { ProgressiveBlurProps } from "./ProgressiveBlur.types";

/**
 * Backdrop of every top bar (D19): blur and darkness are strongest at the
 * very top (under the status bar) and fade to clear at the bottom edge, so
 * the page scrolls under the bar and stays visible through it. By default it
 * runs 24px past the bar's lower edge, so controls at the bottom of the bar
 * (a search field) still sit on a calm backdrop.
 * Blur (T-037): seven backdrop-blur layers, 32px at the top halving down to
 * 0.5px, each masked to an overlapping window of the height (fades in over
 * one eighth, full over the next, fades out over the next), so the blur
 * changes continuously with no visible steps.
 * Tint: one eased `edge-fade` (theme.css, ease-in-out-sine, 9 stops): solid at
 * 95% for the top 40%, then a curve to clear, so there are no bands and no
 * hard edge. A bar with a tint of its own turns it off (`tint={false}`).
 * Place it inside a `relative`, `sticky` or `fixed` element with `isolate`;
 * by default it sits behind the bar's content (-z-10). It never takes taps.
 * Each layer fades itself (opacity on a parent would cut the blur off from
 * the page behind it).
 */
export function ProgressiveBlur({
  visible = true,
  tint = true,
  className = "absolute inset-x-0 top-0 -bottom-6 -z-10",
}: ProgressiveBlurProps) {
  return (
    <div
      aria-hidden
      data-visible={visible}
      className={`group/blur pointer-events-none ${className}`}
    >
      <div className="absolute inset-0 backdrop-blur-[0.5px] transition-opacity duration-200 [mask-image:linear-gradient(to_bottom,transparent_62.5%,var(--color-background)_75%,var(--color-background)_87.5%,transparent)] group-data-[visible=false]/blur:opacity-0" />
      <div className="absolute inset-0 backdrop-blur-[1px] transition-opacity duration-200 [mask-image:linear-gradient(to_bottom,transparent_50%,var(--color-background)_62.5%,var(--color-background)_75%,transparent_87.5%)] group-data-[visible=false]/blur:opacity-0" />
      <div className="absolute inset-0 backdrop-blur-[2px] transition-opacity duration-200 [mask-image:linear-gradient(to_bottom,transparent_37.5%,var(--color-background)_50%,var(--color-background)_62.5%,transparent_75%)] group-data-[visible=false]/blur:opacity-0" />
      <div className="absolute inset-0 backdrop-blur-[4px] transition-opacity duration-200 [mask-image:linear-gradient(to_bottom,transparent_25%,var(--color-background)_37.5%,var(--color-background)_50%,transparent_62.5%)] group-data-[visible=false]/blur:opacity-0" />
      <div className="absolute inset-0 backdrop-blur-[8px] transition-opacity duration-200 [mask-image:linear-gradient(to_bottom,transparent_12.5%,var(--color-background)_25%,var(--color-background)_37.5%,transparent_50%)] group-data-[visible=false]/blur:opacity-0" />
      <div className="absolute inset-0 backdrop-blur-[16px] transition-opacity duration-200 [mask-image:linear-gradient(to_bottom,transparent,var(--color-background)_12.5%,var(--color-background)_25%,transparent_37.5%)] group-data-[visible=false]/blur:opacity-0" />
      <div className="absolute inset-0 backdrop-blur-[32px] transition-opacity duration-200 [mask-image:linear-gradient(to_bottom,var(--color-background)_12.5%,transparent_25%)] group-data-[visible=false]/blur:opacity-0" />
      {tint && (
        <div className="absolute inset-0 edge-fade transition-opacity duration-200 [--edge-fade-max:95%] [--edge-fade-size:60%] group-data-[visible=false]/blur:opacity-0" />
      )}
    </div>
  );
}
