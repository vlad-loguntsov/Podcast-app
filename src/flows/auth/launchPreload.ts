// Loads the app's pictures while the launch animation plays, so the next
// screens open complete and nothing pops in (PO 2026-12-04).

/** Few at a time: a small server drops requests that arrive all at once. */
const AT_ONCE = 4;

/** Kept for the session, so the browser doesn't drop the decoded pictures. */
const loaded = new Map<string, HTMLImageElement>();

const load = (url: string) =>
  new Promise<boolean>((resolve) => {
    const image = new Image();
    image.onload = () => {
      loaded.set(url, image);
      resolve(true);
    };
    image.onerror = () => resolve(false);
    image.src = url;
  });

/** Resolves when every picture has loaded (or failed twice) and fonts are in. */
export async function preloadPictures(urls: string[]) {
  const waiting = urls.filter((url) => !loaded.has(url));
  const worker = async () => {
    for (let url = waiting.shift(); url; url = waiting.shift())
      if (!(await load(url))) await load(url);
  };
  await Promise.all([
    document.fonts.ready,
    ...Array.from({ length: AT_ONCE }, worker),
  ]);
}
