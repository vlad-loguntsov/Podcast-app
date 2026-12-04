export type ProgressiveBlurProps = {
  /**
   * Shows the backdrop; false fades it out (a bar that only needs it once
   * content scrolls under it). On by default.
   */
  visible?: boolean;
  /**
   * Draws the eased darkening (on by default). Off for a bar that brings its
   * own tint (Home's stuck Shorts and tags), so two tints never stack.
   */
  tint?: boolean;
  /** Position, size and stacking; by default `absolute inset-x-0 top-0 -bottom-6 -z-10` (covers its parent and 24px below it, behind its content). */
  className?: string;
};
