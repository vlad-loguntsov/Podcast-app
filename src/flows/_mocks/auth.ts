// Mock data for the Auth flow (T-017). Everything is simulated (PD-28):
// no real provider, no real email. Fictional people and addresses only.
// Legal documents and their preview states live in legal.ts.

/** The address the simulated user signs up with. */
const SAMPLE_EMAIL = "alex.rivera@example.com";

const APP_NAME = "Podcast App";
const STADIUM = "/brand/welcome.webp";

// Launch ──────────────────────────────────────────────────────────────────

export type LaunchMock = {
  appName: string;
  /** Seen through the sound bars; null leaves the bars white. */
  artwork: string | null;
};

export const launchMocks = {
  default: { appName: APP_NAME, artwork: STADIUM },
  noArtwork: { appName: APP_NAME, artwork: null },
} satisfies Record<string, LaunchMock>;

// Welcome ─────────────────────────────────────────────────────────────────

export type WelcomeMock = {
  appName: string;
  promise: string;
  lead: string;
  /** Looping muted background video; null shows the plain gradient. */
  videoSrc: string | null;
  /** First frame of the video, shown until it plays (no dark flash). */
  posterSrc: string | null;
};

const welcome: WelcomeMock = {
  appName: APP_NAME,
  promise: "Your teams. Every day.",
  lead: "Daily shows, news and shorts for the teams you follow.",
  videoSrc: "/brand/welcome.mp4",
  posterSrc: STADIUM,
};

export const welcomeMocks = {
  default: welcome,
  noVideo: { ...welcome, videoSrc: null, posterSrc: null },
} satisfies Record<string, WelcomeMock>;

// Provider prompts (Apple / Google) ───────────────────────────────────────
// A neutral stub: the real provider screen replaces it at integration.
// One "Continue with Apple / Google" signs up new fans and signs in
// returning ones (PO decision 2026-12-03); the provider's answer decides
// where the fan lands.

export type ProviderPromptMock = {
  status: "ready" | "submitting" | "error";
  /** The provider account already has an account here: Continue signs in and lands on Home. */
  accountExists: boolean;
};

const providerReady: ProviderPromptMock = {
  status: "ready",
  accountExists: false,
};

/** Apple and Google. `default` is a new fan, `existingAccount` a returning one. */
export const providerPromptMocks = {
  default: providerReady,
  existingAccount: { ...providerReady, accountExists: true },
  loading: { ...providerReady, status: "submitting" },
  error: { ...providerReady, status: "error" },
} satisfies Record<string, ProviderPromptMock>;

// Forms ───────────────────────────────────────────────────────────────────

export type FormStatus = "ready" | "submitting" | "error";

export type SignUpMock = {
  status: FormStatus;
  email: string;
  password: string;
  agreed: boolean;
  /** Shown under the email field. */
  emailTaken: boolean;
};

const signUpEmpty: SignUpMock = {
  status: "ready",
  email: "",
  password: "",
  agreed: false,
  emailTaken: false,
};
const signUpFilled: SignUpMock = {
  ...signUpEmpty,
  email: SAMPLE_EMAIL,
  password: "Goals-2026",
  agreed: true,
};

export const signUpMocks = {
  default: signUpEmpty,
  filled: signUpFilled,
  weakPassword: { ...signUpFilled, password: "goals", agreed: false },
  emailTaken: { ...signUpFilled, emailTaken: true },
  loading: { ...signUpFilled, status: "submitting" },
  error: { ...signUpFilled, status: "error" },
} satisfies Record<string, SignUpMock>;

export type SignInMock = {
  status: FormStatus;
  email: string;
  password: string;
  wrongPassword: boolean;
};

const signInEmpty: SignInMock = {
  status: "ready",
  email: "",
  password: "",
  wrongPassword: false,
};
const signInFilled: SignInMock = {
  ...signInEmpty,
  email: SAMPLE_EMAIL,
  password: "Goals-2026",
};

export const signInMocks = {
  default: signInEmpty,
  filled: signInFilled,
  wrongPassword: { ...signInFilled, wrongPassword: true },
  loading: { ...signInFilled, status: "submitting" },
  error: { ...signInFilled, status: "error" },
} satisfies Record<string, SignInMock>;

export type ForgotPasswordMock = {
  status: FormStatus;
  email: string;
  /** The "Check your inbox" step. */
  sent: boolean;
};

export const forgotPasswordMocks = {
  default: { status: "ready", email: "", sent: false },
  sent: { status: "ready", email: SAMPLE_EMAIL, sent: true },
  loading: { status: "submitting", email: SAMPLE_EMAIL, sent: false },
  error: { status: "error", email: SAMPLE_EMAIL, sent: false },
} satisfies Record<string, ForgotPasswordMock>;

export type ResetPasswordMock = {
  status: FormStatus;
  email: string;
  password: string;
};

export const resetPasswordMocks = {
  default: { status: "ready", email: SAMPLE_EMAIL, password: "" },
  filled: { status: "ready", email: SAMPLE_EMAIL, password: "Goals-2026!" },
  weakPassword: { status: "ready", email: SAMPLE_EMAIL, password: "goals" },
  loading: {
    status: "submitting",
    email: SAMPLE_EMAIL,
    password: "Goals-2026!",
  },
  error: { status: "error", email: SAMPLE_EMAIL, password: "Goals-2026!" },
} satisfies Record<string, ResetPasswordMock>;

// Email screens ───────────────────────────────────────────────────────────

export type VerifyEmailMock = {
  status: FormStatus;
  email: string;
};

export const verifyEmailMocks = {
  default: { status: "ready", email: SAMPLE_EMAIL },
  loading: { status: "submitting", email: SAMPLE_EMAIL },
  error: { status: "error", email: SAMPLE_EMAIL },
} satisfies Record<string, VerifyEmailMock>;

export type VerifyEmailSuccessMock = {
  /** loading = the app is checking the link it was opened with. */
  status: "ready" | "loading" | "error";
};

export const verifyEmailSuccessMocks = {
  default: { status: "ready" },
  loading: { status: "loading" },
  error: { status: "error" },
} satisfies Record<string, VerifyEmailSuccessMock>;

export type LinkExpiredMock = { status: FormStatus };

/** Shared by /verify-email/expired and /reset-password/expired. */
export const linkExpiredMocks = {
  default: { status: "ready" },
  loading: { status: "submitting" },
  error: { status: "error" },
} satisfies Record<string, LinkExpiredMock>;

/** Your account is blocked: a fixed page, so it has one state. */
export const accountBlockedMocks = {
  default: { supportEmail: "support@example.com" },
};

// Simulated inbox ─────────────────────────────────────────────────────────

export type InboxMessage = {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  time: string;
  /** Not opened yet: the newest email, the one the fan is waiting for. */
  unread?: boolean;
  /** Where tapping the link in this email lands. */
  to: string;
};

export const verifyInbox: InboxMessage[] = [
  {
    id: "verify-new",
    sender: "Podcast App",
    subject: "Confirm your email",
    preview: "Tap the link to finish creating your account.",
    time: "now",
    unread: true,
    to: "/verify-email/success",
  },
  {
    id: "verify-old",
    sender: "Podcast App",
    subject: "Confirm your email",
    preview: "Tap the link to finish creating your account.",
    time: "2 days ago",
    to: "/verify-email/expired",
  },
];

export const resetInbox: InboxMessage[] = [
  {
    id: "reset-new",
    sender: "Podcast App",
    subject: "Reset your password",
    preview: "Tap the link to set a new password.",
    time: "now",
    unread: true,
    to: "/reset-password/k7f2q9",
  },
  {
    id: "reset-old",
    sender: "Podcast App",
    subject: "Reset your password",
    preview: "Tap the link to set a new password.",
    time: "2 days ago",
    to: "/reset-password/expired",
  },
];
