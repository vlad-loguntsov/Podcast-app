// The one source of the legal documents (Terms of Service, Privacy Policy),
// shown at /legal/* (signed out), /settings/legal/* and in the sign-up sheet.
// Fictional text: it reads like a real policy but binds no one.

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDocumentData = {
  id: "terms" | "privacy";
  title: string;
  /** "Last updated Nov 12, 2026", the same date on both documents. */
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export type LegalMock = { status: "ready" | "loading" | "error" };

/** Preview states of every legal page. */
export const legalMocks = {
  default: { status: "ready" },
  loading: { status: "loading" },
  error: { status: "error" },
} satisfies Record<string, LegalMock>;

export const legalDocuments: Record<
  LegalDocumentData["id"],
  LegalDocumentData
> = {
  terms: {
    id: "terms",
    title: "Terms of Service",
    updated: "Last updated Nov 12, 2026",
    intro:
      "These terms explain how you can use the app and what we promise in return. Please read them before you create an account.",
    sections: [
      {
        heading: "1. Your account",
        paragraphs: [
          "You need an account to follow teams and shows, keep a queue and build a streak. Keep your password private and tell us if you think someone else is using your account.",
          "You must be at least 13 years old to create an account.",
        ],
      },
      {
        heading: "2. What you can do",
        paragraphs: [
          "You may stream episodes, shorts and news for your own personal use.",
        ],
        bullets: [
          "Listen and watch on any device where you are signed in.",
          "Share links to episodes with friends.",
          "Follow and unfollow teams, shows and topics at any time.",
        ],
      },
      {
        heading: "3. What you can't do",
        paragraphs: [
          "Don't copy, resell or rebroadcast our shows. Don't try to break, overload or reverse-engineer the app.",
        ],
      },
      {
        heading: "4. Content from our hosts",
        paragraphs: [
          "Opinions on the shows belong to the hosts. Scores, trades and injury news can change quickly, so check official sources before you rely on them.",
        ],
      },
      {
        heading: "5. Ending your account",
        paragraphs: [
          "You can delete your account in Settings at any time. We may suspend accounts that break these terms, and we will tell you why.",
        ],
      },
      {
        heading: "6. Changes to these terms",
        paragraphs: [
          "When we change these terms in a way that matters, we will let you know in the app before the change takes effect.",
        ],
      },
    ],
  },
  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    updated: "Last updated Nov 12, 2026",
    intro:
      "This policy explains what we collect, why we collect it and the choices you have. We keep it short and plain on purpose.",
    sections: [
      {
        heading: "1. What we collect",
        paragraphs: ["We collect only what the app needs to work for you."],
        bullets: [
          "Your name, email and profile photo.",
          "The teams, shows and topics you follow.",
          "What you play and how far you got, so you can pick up where you left off.",
          "Your notification choices.",
        ],
      },
      {
        heading: "2. How we use it",
        paragraphs: [
          "We use your follows and listening to build your feed and your wave, count your streak and send the notifications you asked for. We don't sell your data.",
        ],
      },
      {
        heading: "3. Who we share it with",
        paragraphs: [
          "We share data only with the services that run the app for us, such as hosting and email, and only as much as they need.",
        ],
      },
      {
        heading: "4. Your choices",
        paragraphs: [
          "You can change your follows and notifications in Settings, download a copy of your data from Support, or delete your account and everything in it.",
        ],
      },
      {
        heading: "5. How long we keep it",
        paragraphs: [
          "We keep your data while your account is open. When you delete your account, we delete your follows, history and profile within 30 days.",
        ],
      },
    ],
  },
};
