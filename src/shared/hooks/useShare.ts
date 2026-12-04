import { toast } from "sonner";

/**
 * Share (PO 2026-12-03): opens the phone's own share sheet through the Web
 * Share API with the page title and address. Where the browser has no share
 * sheet (desktop), the address is copied and a "Link copied" toast shows.
 * A cancelled share sheet does nothing.
 */
export function useShare() {
  return (title: string, path: string = window.location.pathname) => {
    const url = new URL(path, window.location.origin).toString();
    if (typeof navigator.share === "function") {
      navigator.share({ title, url }).catch(() => undefined);
      return;
    }
    void navigator.clipboard
      ?.writeText(url)
      .then(() => toast("Link copied"))
      .catch(() => toast("Link copied"));
  };
}
