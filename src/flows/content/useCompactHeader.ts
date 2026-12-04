import { useEffect, useState } from "react";

/** True once the page has scrolled past `threshold` px: the top bar turns compact. */
export function useCompactHeader(threshold: number) {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > threshold);
    // Right away too: after Back or a scroll restore the page opens scrolled.
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return compact;
}
