/**
 * @custom Animated hero backdrop: a WebGL mesh gradient (Paper Shaders) in one hue from the selected cover; shadcn has no backdrop component.
 * @approved Vlad Loguntsov 2026-12-03
 */
import { MeshGradient } from "@paper-design/shaders-react";

/**
 * Hero background (hi-fi #shader + .hot + .vignette): Paper Shaders' mesh
 * gradient in four tones of one hue (coverPalette.ts), two dark side masks in
 * the background colour so the colour rises from the centre, a bottom fade
 * into the page and a light top shade under the header. Decorative only.
 * The parent tweens `colors` when the selected cover changes.
 */
export function HeroBackground({ colors }: { colors: string[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <MeshGradient
        colors={colors}
        distortion={0.7}
        swirl={0.25}
        grainOverlay={0.12}
        speed={0.35}
        className="absolute inset-0 size-full"
      />
      <div className="absolute top-[60px] -left-[190px] h-[640px] w-[300px] rounded-full bg-background blur-[60px]" />
      <div className="absolute top-[60px] -right-[190px] h-[640px] w-[300px] rounded-full bg-background blur-[60px]" />
      <div className="absolute inset-0 bg-radial-[120%_70%_at_50%_108%] from-background from-38% via-background/40 via-70% to-transparent to-86%" />
      <div className="absolute inset-x-0 top-0 h-[18%] edge-fade [--edge-fade-max:55%]" />
    </div>
  );
}
