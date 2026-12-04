import { toggleVariants } from "@/components/ui/toggle";

/** A city chip is a link, not a toggle: it borrows the Toggle chip look (D27). */
export const cityChipClass = toggleVariants({ variant: "chip" });
