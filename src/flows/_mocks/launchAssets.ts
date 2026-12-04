// Every picture the prototype shows, found in the mock data itself, so the
// launch screen can load them all and nothing pops in later.
// The first screens come first: Welcome, the crests of onboarding, Home.

import * as catalog from "./catalog";
import { homeMocks } from "./home";
import { onboardingMocks } from "./onboarding";

const PICTURE = /^\/(?:media|brand|placeholder)\/.+\.(?:jpe?g|png|webp|svg)$/;

function collect(value: unknown, found: Set<string>, seen: Set<object>) {
  if (typeof value === "string") {
    if (PICTURE.test(value)) found.add(value);
  } else if (value && typeof value === "object" && !seen.has(value)) {
    seen.add(value);
    for (const item of Object.values(value)) collect(item, found, seen);
  }
}

const found = new Set(["/brand/welcome.jpg"]);
const seen = new Set<object>();
for (const source of [onboardingMocks.default, homeMocks.default, catalog])
  collect(source, found, seen);

export const launchPictures = [...found];
