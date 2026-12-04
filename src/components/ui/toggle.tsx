import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Toggle as TogglePrimitive } from "radix-ui";

const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap transition-all outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 aria-pressed:bg-muted data-[state=on]:bg-muted dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent hover:bg-muted",
        // D27 chip: filter and pick chips everywhere (Home tags, search
        // filters, cities, Following, onboarding, Tune). Soft fill with the
        // glass blur (content scrolls under the sticky ones); on = inverted,
        // and so is a topic tile inside it (EntityThumb fallback, T-047).
        chip: "rounded-full bg-fill-soft text-xs text-muted-foreground backdrop-blur-(--glass-blur) press-control hover:bg-fill-soft hover:text-muted-foreground aria-pressed:bg-foreground aria-pressed:text-background data-[state=on]:bg-foreground data-[state=on]:text-background data-[state=on]:**:data-[slot=avatar-fallback]:bg-background/12 data-[state=on]:**:data-[slot=avatar-fallback]:text-background",
        // A choice laid over video (full-screen speed, D28): dark glass, on =
        // inverted like a chip.
        "glass-dark":
          "rounded-full glass-dark text-xs text-foreground press-control hover:bg-glass-dark data-[state=on]:bg-foreground data-[state=on]:text-background data-[state=on]:hover:bg-foreground data-[state=on]:hover:text-background",
        // A pick card (onboarding leagues, T-047): a soft 17px card with a
        // big icon; on = primary tint, a 1.5px primary edge and a glow.
        card: "relative flex-col items-start justify-between rounded-xl bg-fill-soft text-left whitespace-normal transition-[scale,background-color,box-shadow] duration-200 press-card hover:bg-fill-soft data-[state=on]:bg-primary/20 data-[state=on]:shadow-[inset_0_0_0_1.5px_var(--color-primary),0_12px_32px_-14px_var(--color-primary)] data-[state=on]:hover:bg-primary/20 [&_svg:not([class*='size-'])]:size-7",
        // Segmented control inside a soft track (Tune: Mix, Episode length).
        segment:
          "flex-1 rounded-full! text-xs text-muted-foreground hover:bg-transparent hover:text-foreground data-[state=on]:bg-foreground data-[state=on]:text-background data-[state=on]:hover:bg-foreground",
      },
      size: {
        default:
          "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        sm: "h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
    },
    compoundVariants: [
      {
        // One chip height (32px, hi-fi .tag); a leading avatar or icon tile
        // sits 5px from the edge, a plain icon 10px.
        variant: "chip",
        size: "default",
        class:
          "h-8 shrink-0 gap-1.5 px-3.5 compact:h-7 compact:px-3 has-data-[slot=avatar]:pl-[5px] has-data-[slot=entity-thumb]:pl-[5px] has-data-[icon=inline-start]:pl-2.5 has-data-[icon=inline-end]:pr-2.5",
      },
      {
        variant: "glass-dark",
        size: "default",
        class: "h-9 min-w-11 px-3",
      },
      {
        variant: "segment",
        size: "default",
        class: "h-9",
      },
      {
        variant: "card",
        size: "default",
        class: "h-26 p-3.5",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
