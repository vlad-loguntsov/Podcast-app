import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

import { Separator } from "@/components/ui/separator";

const itemGroupVariants = cva("group/item-group flex w-full flex-col", {
  variants: {
    variant: {
      default: "gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2",
      // D14: `cell` rows grouped on one soft card.
      card: "overflow-hidden rounded-xl bg-fill-soft",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

function ItemGroup({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemGroupVariants>) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(itemGroupVariants({ variant }), className)}
      {...props}
    />
  );
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-2", className)}
      {...props}
    />
  );
}

const itemVariants = cva(
  "group/item flex w-full flex-wrap items-center rounded-lg border text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-muted",
  {
    variants: {
      variant: {
        default: "border-transparent",
        outline: "border-border",
        muted: "border-transparent bg-muted/50",
        // D7/D27 list rows (T-047): the press lives in the variant, never at
        // a call site. `row`: a list row on the page, its press highlight
        // bleeds 10px past the text column (Browse, search, tile pages).
        row: "flex-nowrap rounded-none border-0 press-row [a]:hover:bg-transparent",
        // `cell`: a row inside a grouped soft card (Settings, sheet lists):
        // the highlight fills the row edge to edge, square.
        cell: "flex-nowrap rounded-none border-transparent press-row [--press-row-inset:0] [--press-row-radius:0] [a]:hover:bg-transparent",
        // `tile`: a row that is its own rounded box (Library follows and
        // pinned rows): the highlight fills the box.
        tile: "flex-nowrap border-transparent press-row [--press-row-inset:0] [a]:hover:bg-transparent",
        // `feed`: episode and news rows (D7, T-050): a `row` with a divider
        // under it, except the last one.
        feed: "flex-nowrap rounded-none border-0 border-b border-border press-row transition-[scale] duration-[450ms] ease-out last:border-b-0 motion-reduce:transition-none [a]:hover:bg-transparent",
        // `queue`: a rounded box in the player's queue; data-kind lights the
        // current one and fades what has played.
        queue:
          "flex-nowrap rounded-xl border-0 press-row transition-[scale] duration-[450ms] ease-out [--press-row-inset:0] [--press-row-radius:var(--radius-xl)] data-[kind=current]:bg-fill-soft data-[kind=history]:opacity-50 motion-reduce:transition-none",
      },
      size: {
        default: "gap-2.5 px-3 py-2.5",
        sm: "gap-2.5 px-3 py-2.5",
        xs: "gap-2 px-2.5 py-2 in-data-[slot=dropdown-menu-content]:p-0",
      },
    },
    compoundVariants: [
      { variant: "row", size: "default", class: "gap-3 px-0 py-2" },
      { variant: "cell", size: "default", class: "p-3.5" },
      { variant: "tile", size: "default", class: "gap-3 px-2.5 py-2" },
      { variant: "feed", size: "default", class: "gap-3 px-0 py-3" },
      { variant: "queue", size: "default", class: "gap-3 px-2.5 py-2" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Item({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={cn(itemVariants({ variant, size, className }))}
      {...props}
    />
  );
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "[&_svg:not([class*='size-'])]:size-4",
        // D14: the 32px icon tile of a `cell` row; a picture fills it.
        tile: "size-8 overflow-hidden rounded-sm bg-fill-soft text-muted-foreground data-[round=true]:rounded-full [&_img]:size-full [&_img]:object-cover [&_svg:not([class*='size-'])]:size-[18px]",
        image:
          "size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function ItemMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  );
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
        className,
      )}
      {...props}
    />
  );
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-left text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className,
      )}
      {...props}
    />
  );
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  );
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className,
      )}
      {...props}
    />
  );
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className,
      )}
      {...props}
    />
  );
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
};
