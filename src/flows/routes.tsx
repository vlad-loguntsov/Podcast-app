// src/flows/routes.tsx
//
// DESIGNER-OWNED. The declarative route tree: structure and navigation only.
// There is deliberately no `loader` or `guard` field — there's nowhere to put
// logic, which is what keeps this folder safe to own.
//
// /app/router.tsx consumes this tree generically and builds the real router
// from it. Adding a screen = drop a component in src/flows/<name>/ and add an
// entry here. You never touch /app.
//
// Param syntax is `:id` (readable). The bridge in /app translates it to
// TanStack's `$id` — don't write `$id` here.

import type { ComponentType } from "react";
import { adminSignInMocks, usersMocks } from "./_mocks/admin";
import AdminSignInScreen from "./admin/AdminSignInScreen";
import UsersScreen from "./admin/UsersScreen";
import { shortsMocks } from "./_mocks/shorts";
import ShortsScreen from "./shorts/ShortsScreen";
import {
  aboutMocks,
  changePasswordMocks,
  notificationsMocks,
  preferencesMocks,
  settingsMocks,
  supportMocks,
} from "./_mocks/settings";
import { legalMocks } from "./_mocks/legal";
import AboutScreen from "./settings/AboutScreen";
import ChangePasswordScreen from "./settings/ChangePasswordScreen";
import NotificationsScreen from "./settings/NotificationsScreen";
import PreferencesScreen from "./settings/PreferencesScreen";
import PrivacyScreen from "./settings/PrivacyScreen";
import SettingsScreen from "./settings/SettingsScreen";
import SupportScreen from "./settings/SupportScreen";
import TermsScreen from "./settings/TermsScreen";
import { teamScreenMocks } from "./_mocks/content";
import {
  hostScreenMocks,
  newsScreenMocks,
  showScreenMocks,
} from "./_mocks/contentPages";
import HostScreen from "./content/HostScreen";
import NewsScreen from "./content/NewsScreen";
import ShowScreen from "./content/ShowScreen";
import TeamScreen from "./content/TeamScreen";
import AccountBlockedScreen from "./auth/AccountBlockedScreen";
import ForgotPasswordScreen from "./auth/ForgotPasswordScreen";
import LaunchScreen from "./auth/LaunchScreen";
import LegalScreen from "./auth/LegalScreen";
import LinkExpiredScreen from "./auth/LinkExpiredScreen";
import ProviderPromptScreen from "./auth/ProviderPromptScreen";
import ResetPasswordScreen from "./auth/ResetPasswordScreen";
import SignInScreen from "./auth/SignInScreen";
import SignUpScreen from "./auth/SignUpScreen";
import VerifyEmailScreen from "./auth/VerifyEmailScreen";
import VerifyEmailSuccessScreen from "./auth/VerifyEmailSuccessScreen";
import WelcomeScreen from "./auth/WelcomeScreen";
import {
  accountBlockedMocks,
  forgotPasswordMocks,
  launchMocks,
  linkExpiredMocks,
  providerPromptMocks,
  resetPasswordMocks,
  signInMocks,
  signUpMocks,
  verifyEmailMocks,
  verifyEmailSuccessMocks,
  welcomeMocks,
} from "./_mocks/auth";
import { episodeMocks, playerMocks, queueMocks } from "./_mocks/player";
import EpisodeScreen from "./player/EpisodeScreen";
import PlayerScreen from "./player/PlayerScreen";
import QueueScreen from "./player/QueueScreen";
import { homeMocks } from "./_mocks/home";
import HomeScreen from "./home/HomeScreen";
import { continueMocks, historyMocks, libraryMocks } from "./_mocks/library";
import ContinueListeningScreen from "./library/ContinueListeningScreen";
import HistoryScreen from "./library/HistoryScreen";
import LibraryScreen from "./library/LibraryScreen";
import { onboardingMocks } from "./_mocks/onboarding";
import OnboardingScreen from "./onboarding/OnboardingScreen";
import { browseMocks } from "./_mocks/browse";
import { searchScreenMocks } from "./_mocks/browseSearch";
import { tileScreenMocks } from "./_mocks/browseTiles";
import BrowseScreen from "./browse/BrowseScreen";
import TileScreen from "./browse/TileScreen";

export type FlowRoute = {
  /** "/" | "loans" | ":id". Nested under the parent's path. */
  path: string;
  /** The screen. Omit on a node that exists purely to group children. */
  component?: ComponentType;
  children?: FlowRoute[];
  /**
   * Design annotation ONLY — grouping/labels for the DevBar and the Flow Map.
   * NOT enforcement: `meta.role: "admin"` restricts nothing.
   * Real role guards are dev's, in /app.
   */
  meta?: {
    role?: string;
    flow?: string;
    label?: string;
    /** Sample values so detail routes are clickable, e.g. { id: "1001" }. */
    sampleParams?: Record<string, string>;
    /** The DevBar lists these states while designing the screen. */
    previewStates?: readonly string[];
  };
};

export const routes: FlowRoute[] = [
  // Your flows go here. Shape reminder — delete this comment, not the pattern:
  //
  // {
  //   path: "loans",
  //   component: LoansListScreen,          // renders at /loans
  //   meta: { role: "underwriter", flow: "Loans", label: "Loans list" },
  //   children: [
  //     {
  //       path: ":id",
  //       component: LoanDetailsScreen,    // renders at /loans/1001
  //       meta: { role: "underwriter", flow: "Loans", label: "Loan details",
  //               sampleParams: { id: "1001" } },
  //     },
  //   ],
  // },

  // Admin web panel (E6-3): responsive desktop, not the phone app
  {
    path: "admin",
    component: AdminSignInScreen,
    meta: {
      role: "admin",
      flow: "Admin",
      label: "Admin sign in",
      previewStates: Object.keys(adminSignInMocks),
    },
    children: [
      {
        path: "users",
        component: UsersScreen,
        meta: {
          role: "admin",
          flow: "Admin",
          label: "Users",
          previewStates: Object.keys(usersMocks),
        },
      },
    ],
  },
  // Shorts (T-013)
  {
    path: "shorts",
    component: ShortsScreen,
    meta: {
      role: "fan",
      flow: "Shorts",
      label: "Shorts",
      previewStates: Object.keys(shortsMocks),
    },
    children: [
      {
        path: ":id",
        component: ShortsScreen,
        meta: {
          role: "fan",
          flow: "Shorts",
          label: "Shorts at a short",
          sampleParams: { id: "s04" },
          previewStates: Object.keys(shortsMocks),
        },
      },
    ],
  },
  // Settings (T-016)
  {
    path: "settings",
    component: SettingsScreen,
    meta: {
      role: "fan",
      flow: "Settings",
      label: "Settings",
      previewStates: Object.keys(settingsMocks),
    },
    children: [
      {
        path: "profile-picture",
        component: SettingsScreen,
        meta: {
          role: "fan",
          flow: "Settings",
          label: "Profile photo sheet",
          previewStates: Object.keys(settingsMocks),
        },
      },
      {
        path: "preferences",
        component: PreferencesScreen,
        meta: {
          role: "fan",
          flow: "Settings",
          label: "Your teams and topics",
          previewStates: Object.keys(preferencesMocks),
        },
      },
      {
        path: "notifications",
        component: NotificationsScreen,
        meta: {
          role: "fan",
          flow: "Settings",
          label: "Notifications",
          previewStates: Object.keys(notificationsMocks),
        },
      },
      {
        path: "change-password",
        component: ChangePasswordScreen,
        meta: {
          role: "fan",
          flow: "Settings",
          label: "Change password",
          previewStates: Object.keys(changePasswordMocks),
        },
      },
      {
        path: "support",
        component: SupportScreen,
        meta: {
          role: "fan",
          flow: "Settings",
          label: "Support",
          previewStates: Object.keys(supportMocks),
        },
      },
      {
        path: "legal",
        children: [
          {
            path: "terms",
            component: TermsScreen,
            meta: {
              role: "fan",
              flow: "Settings",
              label: "Terms of Service",
              previewStates: Object.keys(legalMocks),
            },
          },
          {
            path: "privacy",
            component: PrivacyScreen,
            meta: {
              role: "fan",
              flow: "Settings",
              label: "Privacy Policy",
              previewStates: Object.keys(legalMocks),
            },
          },
        ],
      },
      {
        path: "about",
        component: AboutScreen,
        meta: {
          role: "fan",
          flow: "Settings",
          label: "About",
          previewStates: Object.keys(aboutMocks),
        },
      },
    ],
  },
  // Content (T-012)
  {
    path: "teams/:id",
    component: TeamScreen,
    meta: {
      role: "fan",
      flow: "Content",
      label: "Team",
      sampleParams: { id: "hawks" },
      previewStates: Object.keys(teamScreenMocks),
    },
  },
  {
    path: "shows/:id",
    component: ShowScreen,
    meta: {
      role: "fan",
      flow: "Content",
      label: "Show",
      sampleParams: { id: "hawks-film-room" },
      previewStates: Object.keys(showScreenMocks),
    },
  },
  {
    path: "hosts/:id",
    component: HostScreen,
    meta: {
      role: "fan",
      flow: "Content",
      label: "Host",
      sampleParams: { id: "mateo-torres" },
      previewStates: Object.keys(hostScreenMocks),
    },
  },
  {
    path: "news/:id",
    component: NewsScreen,
    meta: {
      role: "fan",
      flow: "Content",
      label: "News article",
      sampleParams: { id: "n01" },
      previewStates: Object.keys(newsScreenMocks),
    },
  },
  // Auth (T-017). The app opens on the launch screen, which leads to Welcome.
  {
    path: "/",
    component: LaunchScreen,
    meta: {
      role: "unregistered",
      flow: "Auth",
      label: "Launch",
      previewStates: Object.keys(launchMocks),
    },
  },
  {
    path: "welcome",
    component: WelcomeScreen,
    meta: {
      role: "unregistered",
      flow: "Auth",
      label: "Welcome",
      previewStates: Object.keys(welcomeMocks),
    },
    children: [
      {
        path: "apple",
        component: ProviderPromptScreen,
        meta: {
          role: "unregistered",
          flow: "Auth",
          label: "Continue with Apple",
          previewStates: Object.keys(providerPromptMocks),
        },
      },
      {
        path: "google",
        component: ProviderPromptScreen,
        meta: {
          role: "unregistered",
          flow: "Auth",
          label: "Continue with Google",
          previewStates: Object.keys(providerPromptMocks),
        },
      },
    ],
  },
  {
    path: "sign-up",
    component: SignUpScreen,
    meta: {
      role: "unregistered",
      flow: "Auth",
      label: "Sign up with email",
      previewStates: Object.keys(signUpMocks),
    },
  },
  {
    path: "legal",
    children: [
      {
        path: "terms",
        component: LegalScreen,
        meta: {
          role: "unregistered",
          flow: "Auth",
          label: "Terms of Service",
          previewStates: Object.keys(legalMocks),
        },
      },
      {
        path: "privacy",
        component: LegalScreen,
        meta: {
          role: "unregistered",
          flow: "Auth",
          label: "Privacy Policy",
          previewStates: Object.keys(legalMocks),
        },
      },
    ],
  },
  {
    path: "verify-email",
    component: VerifyEmailScreen,
    meta: {
      role: "unregistered",
      flow: "Auth",
      label: "Verify email",
      previewStates: Object.keys(verifyEmailMocks),
    },
    children: [
      {
        path: "success",
        component: VerifyEmailSuccessScreen,
        meta: {
          role: "unregistered",
          flow: "Auth",
          label: "Email verified",
          previewStates: Object.keys(verifyEmailSuccessMocks),
        },
      },
      {
        path: "expired",
        component: LinkExpiredScreen,
        meta: {
          role: "unregistered",
          flow: "Auth",
          label: "Verification link expired",
          previewStates: Object.keys(linkExpiredMocks),
        },
      },
    ],
  },
  {
    path: "account-blocked",
    component: AccountBlockedScreen,
    meta: {
      role: "logged-out",
      flow: "Auth",
      label: "Your account is blocked",
      previewStates: Object.keys(accountBlockedMocks),
    },
  },
  {
    path: "sign-in",
    component: SignInScreen,
    meta: {
      role: "logged-out",
      flow: "Auth",
      label: "Sign in",
      previewStates: Object.keys(signInMocks),
    },
  },
  {
    path: "forgot-password",
    component: ForgotPasswordScreen,
    meta: {
      role: "logged-out",
      flow: "Auth",
      label: "Forgot password",
      previewStates: Object.keys(forgotPasswordMocks),
    },
  },
  {
    path: "reset-password",
    children: [
      {
        path: "expired",
        component: LinkExpiredScreen,
        meta: {
          role: "logged-out",
          flow: "Auth",
          label: "Reset link expired",
          previewStates: Object.keys(linkExpiredMocks),
        },
      },
      {
        path: ":token",
        component: ResetPasswordScreen,
        meta: {
          role: "logged-out",
          flow: "Auth",
          label: "Set a new password",
          sampleParams: { token: "k7f2q9" },
          previewStates: Object.keys(resetPasswordMocks),
        },
      },
    ],
  },
  // Player (T-011)
  {
    path: "player",
    component: PlayerScreen,
    meta: {
      role: "fan",
      flow: "Player",
      label: "Player",
      previewStates: Object.keys(playerMocks),
    },
    children: [
      {
        path: "queue",
        component: QueueScreen,
        meta: {
          role: "fan",
          flow: "Player",
          label: "Queue",
          previewStates: Object.keys(queueMocks),
        },
      },
    ],
  },
  {
    path: "episodes",
    children: [
      {
        path: ":id",
        component: EpisodeScreen,
        meta: {
          role: "fan",
          flow: "Player",
          label: "Episode",
          sampleParams: { id: "e03" },
          previewStates: Object.keys(episodeMocks),
        },
      },
    ],
  },
  // Home (T-010)
  {
    path: "home",
    component: HomeScreen,
    meta: {
      role: "logged-in",
      flow: "Home",
      label: "Home",
      previewStates: Object.keys(homeMocks),
    },
  },
  // Library (T-015)
  {
    path: "library",
    component: LibraryScreen,
    meta: {
      role: "fan",
      flow: "Library",
      label: "Library",
      previewStates: Object.keys(libraryMocks),
    },
    children: [
      {
        path: "continue",
        component: ContinueListeningScreen,
        meta: {
          role: "fan",
          flow: "Library",
          label: "Continue listening",
          previewStates: Object.keys(continueMocks),
        },
      },
      {
        path: "history",
        component: HistoryScreen,
        meta: {
          role: "fan",
          flow: "Library",
          label: "History",
          previewStates: Object.keys(historyMocks),
        },
      },
    ],
  },
  // Onboarding (T-018)
  {
    path: "onboarding",
    component: OnboardingScreen,
    meta: {
      role: "logged-in",
      flow: "Onboarding",
      label: "Onboarding",
      previewStates: Object.keys(onboardingMocks),
    },
  },
  // Browse (T-014)
  {
    path: "browse",
    component: BrowseScreen,
    meta: {
      role: "fan",
      flow: "Browse",
      label: "Browse",
      previewStates: Object.keys(browseMocks),
    },
    children: [
      // Deep link into Browse already in search mode (T-034): search itself
      // runs in place on /browse; this entry also carries the search states.
      {
        path: "search",
        component: BrowseScreen,
        meta: {
          role: "fan",
          flow: "Browse",
          label: "Search",
          previewStates: Object.keys(searchScreenMocks),
        },
      },
      {
        path: "leagues/:id",
        component: TileScreen,
        meta: {
          role: "fan",
          flow: "Browse",
          label: "League page",
          sampleParams: { id: "cpl" },
          previewStates: Object.keys(tileScreenMocks),
        },
      },
      {
        path: "cities/:id",
        component: TileScreen,
        meta: {
          role: "fan",
          flow: "Browse",
          label: "City page",
          sampleParams: { id: "harbor-city" },
          previewStates: Object.keys(tileScreenMocks),
        },
      },
      {
        path: "categories/:id",
        component: TileScreen,
        meta: {
          role: "fan",
          flow: "Browse",
          label: "Category page",
          sampleParams: { id: "draft" },
          previewStates: Object.keys(tileScreenMocks),
        },
      },
    ],
  },
];
