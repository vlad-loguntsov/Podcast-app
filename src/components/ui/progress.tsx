"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Progress as ProgressPrimitive } from "radix-ui";

const progressVariants = cva(
  "relative flex w-full items-center overflow-x-hidden rounded-full",
  {
    variants: {
      variant: {
        default: "bg-track *:data-[slot=progress-indicator]:bg-foreground",
        // Listening progress inside a list row: quieter than the title.
        muted: "bg-track *:data-[slot=progress-indicator]:bg-muted-foreground",
        // Over artwork or a tinted card.
        imagery:
          "bg-foreground/20 *:data-[slot=progress-indicator]:bg-foreground",
        // The streak goal.
        streak:
          "bg-track *:data-[slot=progress-indicator]:rounded-full *:data-[slot=progress-indicator]:bg-chart-4",
        // Steps of a flow (onboarding, T-050): one dot each, the current one a
        // wide pill. `value` is the current step, `max` how many there are.
        steps:
          "w-auto gap-1.5 *:data-[slot=progress-step]:data-[state=done]:bg-foreground/60 *:data-[slot=progress-step]:data-[state=on]:w-5 *:data-[slot=progress-step]:data-[state=on]:bg-foreground",
        // Password strength: the colour follows data-level on the parent
        // `group/meter`.
        strength:
          "bg-track group-data-[level=fair]/meter:*:bg-chart-4 group-data-[level=good]/meter:*:bg-chart-5 group-data-[level=strong]/meter:*:bg-chart-5 group-data-[level=weak]/meter:*:bg-destructive",
      },
      size: {
        default: "h-1",
        sm: "h-[3px]",
        lg: "h-1.5",
        // A 2px line with square ends, on the edge of a card.
        edge: "h-0.5 rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const stepState = (step: number, current: number) =>
  step < current ? "done" : step === current ? "on" : "todo";

function Progress({
  className,
  variant = "default",
  size = "default",
  value,
  max,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressVariants>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={variant === "steps" ? value : undefined}
      max={max}
      className={cn(progressVariants({ variant, size }), className)}
      {...props}
    >
      {variant === "steps" ? (
        Array.from({ length: max ?? 0 }, (_, index) => (
          <span
            key={index}
            data-slot="progress-step"
            data-state={stepState(index + 1, value ?? 0)}
            className="size-1.5 rounded-full bg-foreground/25 transition-[width,background-color] duration-300"
          />
        ))
      ) : (
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="size-full flex-1 bg-primary transition-all"
          style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
        />
      )}
    </ProgressPrimitive.Root>
  );
}

export { Progress };
