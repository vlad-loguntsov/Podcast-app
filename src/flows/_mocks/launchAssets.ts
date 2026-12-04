// Every picture the prototype shows, found in the mock data itself, so the
// launch screen can load them and nothing pops in later.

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

const found = new Set(["/brand/welcome.webp"]);
const seen = new Set<object>();
const { deck, tags, shorts } = homeMocks.default;
for (const source of [onboardingMocks.default, deck, tags, shorts])
  collect(source, found, seen);

/** Welcome, onboarding and the top of Home: the launch screen waits for these. */
export const launchPictures = [...found];

for (const source of [homeMocks.default, catalog]) collect(source, found, seen);

/** Every other picture: they load in the background after launch. */
export const laterPictures = [...found].slice(launchPictures.length);
