import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground press-control hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground press-control hover:bg-secondary-hover aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive text-destructive-foreground press-control hover:bg-destructive/90 focus-visible:border-destructive/40 focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
        // D28: a control over imagery (hero back and more, play overlay).
        glass:
          "glass text-foreground press-control transition-[scale,translate,opacity]",
        // D5 fill-soft: a quiet filled control (follow, streak, small actions).
        soft: "bg-fill-soft text-foreground press-control transition-[scale,translate,opacity]",
        // A control floating over scrolling content (Jump to current).
        float:
          "bg-secondary text-secondary-foreground shadow-float press-control hover:bg-secondary-hover",
        // The player's Play: the fill comes from the artwork (D9), set as
        // --play-accent on the button or around it.
        accent:
          "bg-(--play-accent,var(--foreground)) text-background shadow-float press-control transition-[background-color,scale] duration-500",
        // The deck's Play: fill and glow in the selected card's --deck-accent.
        "accent-glow":
          "bg-(--deck-accent) text-foreground shadow-[0_10px_28px_-14px_var(--deck-accent)] press-control transition-[width,gap,background-color,scale] duration-500 ease-[cubic-bezier(.3,1.25,.5,1)]",
        // Playback rows (deck, player): previous, next, −15 and +30; the quiet
        // look is the player's previous and next.
        transport:
          "text-foreground press-control transition-[scale,translate,opacity] disabled:opacity-30",
        "transport-quiet":
          "text-muted-foreground press-control transition-[scale,translate,opacity] disabled:opacity-30",
        // `plain` at the utility level (D25): Queue and the deck's right slot.
        subtle:
          "text-subtle-foreground press-control transition-[scale,translate,opacity]",
        // No fill and no hover fill: icon and text buttons in bars and rows.
        plain: "press-control transition-[scale,translate,opacity]",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 px-2 text-xs has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 px-2.5 text-xs has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7",
        "icon-lg": "size-9",
        // Top bar Back, ⋯, close and mute (D11): 40px circle, 22px icon.
        bar: "size-10 [&_svg:not([class*='size-'])]:size-[22px]",
        // The 48px primary (sheets, auth, onboarding): card press, D7.
        cta: "h-12 gap-2 px-5 press-card compact:h-8 compact:px-3.5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        // The episode page's Play pill (D8, PO-approved): 16/24 semibold label.
        play: "gap-0 text-base font-semibold press-control",
        // Playback rows: the 76px Play circle, 32px icon. `data-expanded`
        // widens it into the deck's icon + label pill; `data-loading` keeps it
        // at full strength while it is disabled.
        "transport-play":
          "size-[76px] gap-0 text-base font-semibold press-control data-[expanded=true]:w-[164px] data-[expanded=true]:gap-2 data-[loading=true]:disabled:opacity-100 [&_[data-slot=spinner]]:size-8 [&_svg:not([class*='size-'])]:size-8 data-[expanded=true]:[&_svg:not([class*='size-'])]:size-6",
        // 52px: main previous and next, −15 and +30 (a larger icon around the
        // number).
        transport:
          "size-[52px] [&_svg:not([class*='size-'])]:size-[26px] has-data-[slot=text]:[&_svg:not([class*='size-'])]:size-[34px]",
        // 44px: quiet previous and next, Queue, the deck's right slot.
        "transport-sm": "size-11 [&_svg:not([class*='size-'])]:size-[22px]",
        // An invisible button stretched over its card or row; it takes the
        // card's corners, and the focus ring stays inside them.
        overlay:
          "absolute inset-0 size-full rounded-[inherit] focus-visible:ring-inset",
        // A block of content that is one button (profile block): card press.
        card: "h-auto justify-start rounded-xl p-2 text-left whitespace-normal press-card",
        // A picture or icon above its label (tab bar, crest picks).
        stack:
          "h-auto flex-col gap-1.5 rounded-xl active:not-aria-[haspopup]:translate-y-0",
        // A round photo above a two-line name, 88px wide (compact hosts).
        person:
          "h-auto w-[88px] min-w-0 flex-col justify-start gap-2 rounded-xl border-0 text-center font-normal whitespace-normal active:not-aria-[haspopup]:translate-y-0",
        // A 48px cover that is the button (episode rows, D7).
        cover: "size-12 overflow-hidden rounded-sm",
        // A small action on the corner of an avatar, cut out of the page.
        "avatar-badge":
          "size-6 ring-3 ring-background after:absolute after:-inset-2 [&_svg:not([class*='size-'])]:size-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
