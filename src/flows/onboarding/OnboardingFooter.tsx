import { Button } from "@/components/ui/button";
import type { OnboardingFooterProps } from "./OnboardingFooter.types";

/**
 * The bottom action. While more cards wait to be set up (Shows), a wider
 * button leads to the next card and Continue stays small beside it; on the
 * last card Continue grows over the whole row and turns white.
 */
export function OnboardingFooter({
  hidden,
  label,
  variant,
  disabled,
  onClick,
  next,
}: OnboardingFooterProps) {
  return (
    <div
      data-hidden={hidden}
      className="absolute inset-x-0 bottom-0 z-40 edge-fade edge-fade-b px-4 [--edge-fade-size:60%] pt-8 pb-[max(env(safe-area-inset-bottom),1rem)] transition-[opacity,translate] duration-300 data-[hidden=true]:pointer-events-none data-[hidden=true]:translate-y-4 data-[hidden=true]:opacity-0"
    >
      <div
        data-split={next !== null}
        className="group/split grid grid-cols-[1fr_0fr] transition-[grid-template-columns] duration-500 ease-[cubic-bezier(.22,.8,.24,1)] data-[split=true]:grid-cols-[1fr_1.8fr]"
      >
        <Button
          size="cta"
          variant={variant}
          disabled={disabled}
          onClick={onClick}
          className="w-full min-w-0"
        >
          {label}
        </Button>
        <div
          inert={!next}
          className="min-w-0 overflow-hidden opacity-0 transition-opacity duration-300 group-data-[split=true]/split:opacity-100"
        >
          <div className="pl-2.5">
            <Button size="cta" onClick={next?.onClick} className="w-full">
              <span className="truncate">{next?.label ?? "Next"}</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
