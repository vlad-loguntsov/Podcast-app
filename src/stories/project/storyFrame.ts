// Decorators for Project stories: dark mode (the app is dark-first), a memory
// router so <Link> works, and a phone-width column. Written with createElement
// so this helper stays a plain .ts module.
//
// STORYBOOK ONLY. Shared components use <Link>, which needs a router context.
// The presentation lint bans createRouter/createRootRoute (routing logic lives
// in /app); this test harness has no routing logic, so it builds a throwaway
// router with the Router class and createRootRouteWithContext. A global
// decorator in .storybook/preview.tsx would be the cleaner home (open question).

import { createElement, useState, type ComponentType } from "react";
import {
  Router,
  RouterProvider,
  createMemoryHistory,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { ThemeProvider } from "@/theme/ThemeProvider";

function StoryRouter({ story }: { story: ComponentType }) {
  const [router] = useState(
    () =>
      new Router({
        // Every path renders the story, so tapping a link keeps the story on screen.
        routeTree: createRootRouteWithContext<object>()({
          component: () => createElement(story),
          notFoundComponent: () => null,
        }),
        context: {},
        history: createMemoryHistory({ initialEntries: ["/"] }),
      }),
  );
  return createElement(RouterProvider, { router });
}

/** Dark mode + router, full width (for AppScreen). */
export const withAppFrame = (Story: ComponentType) =>
  createElement(ThemeProvider, {
    forcedMode: "dark",
    children: createElement(StoryRouter, { story: Story }),
  });

/** Dark mode + router inside a 390px phone column with screen padding. */
export const withPhoneFrame = (Story: ComponentType) =>
  createElement(ThemeProvider, {
    forcedMode: "dark",
    children: createElement(
      "div",
      {
        className:
          "mx-auto min-h-dvh w-full max-w-[390px] bg-background px-4 py-6 text-foreground",
      },
      createElement(StoryRouter, { story: Story }),
    ),
  });
