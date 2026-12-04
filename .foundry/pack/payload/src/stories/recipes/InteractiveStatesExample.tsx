import { Button } from "@/components/ui/button";

export function InteractiveStatesExample() {
  return (
    <>
      <Button
        className="hover:bg-secondary hover:text-secondary-foreground focus-visible:ring-2 aria-pressed:bg-accent aria-pressed:text-accent-foreground"
        aria-pressed={false}
      >
        Preview state
      </Button>
      <Button
        className="hover:bg-secondary hover:text-secondary-foreground focus-visible:ring-2 aria-pressed:bg-accent aria-pressed:text-accent-foreground"
        aria-pressed={true}
      >
        Selected state
      </Button>
    </>
  );
}
