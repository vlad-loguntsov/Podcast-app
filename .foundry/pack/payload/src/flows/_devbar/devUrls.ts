// src/flows/_devbar/devUrls.ts
// The defaults are generated from the same settings as the npm scripts.
// Init supplies both ports to each server so links work in both directions.
export const APP_PORT = Number(import.meta.env.VITE_FOUNDRY_APP_PORT ?? 5173);
export const STORYBOOK_PORT = Number(import.meta.env.VITE_FOUNDRY_STORYBOOK_PORT ?? 6006);

export const APP_URL = `http://localhost:${APP_PORT}`;
export const STORYBOOK_URL = `http://localhost:${STORYBOOK_PORT}`;

/**
 * Deep link to the Flow Map story. The story ID is derived from the story's
 * `title` ("System/Flow Map") and its export name (`AllFlows`) — rename either
 * and this 404s. See FlowMap.stories.tsx.
 */
export const FLOWMAP_URL = `${STORYBOOK_URL}/?path=/story/system-flow-map--all-flows`;
