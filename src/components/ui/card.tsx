import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

const cardVariants = cva(
  "group/card flex flex-col overflow-hidden rounded-xl text-sm text-card-foreground",
  {
    variants: {
      variant: {
        default:
          "gap-(--card-spacing) bg-card py-(--card-spacing) ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        // D7 (T-050): a card that opens something. It is the link itself
        // (`asChild`), or its first child is a stretched Link or overlay
        // Button and the other controls in it keep their own press.
        pressable:
          "relative isolate transition-transform duration-200 ease-out press-card data-[press=holding]:duration-[450ms] data-[size=sm]:rounded-lg motion-reduce:transition-none",
        // The same card without a press: a panel with its own controls.
        panel: "relative isolate",
      },
      // Fill of the pressable and panel cards.
      fill: {
        soft: "bg-fill-soft",
        // No surface of its own: the picture inside has the corners.
        none: "overflow-visible rounded-none",
        // D28: over a hero, and over video.
        glass: "glass",
        "glass-dark": "glass-dark",
        // A bar floating over the page (the player's compact bar).
        float: "bg-chrome shadow-float",
        // The mini-player (D9): tinted by its artwork (miniPlayerTint.ts),
        // lifted while it is scrubbed (miniPlayerSeek.ts).
        artwork:
          "bg-chrome bg-linear-to-r from-(--mini-from) to-(--mini-to) shadow-chrome transition-[scale,filter] [--mini-from:var(--color-chrome)] [--mini-to:var(--color-chrome)] data-seeking:scale-[1.015]! data-seeking:brightness-115",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Card({
  className,
  size = "default",
  variant = "default",
  fill = variant === "default" ? undefined : "soft",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof cardVariants> & {
    size?: "default" | "sm";
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="card"
      data-size={size}
      data-variant={variant}
      className={cn(cardVariants({ variant, fill }), className)}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
        className,
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
