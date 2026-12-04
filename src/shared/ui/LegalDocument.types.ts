export type LegalSectionData = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDocumentProps = {
  /** "Last updated Nov 12, 2026". Leave it out where the frame already shows it (the sign-up sheet). */
  updated?: string;
  intro: string;
  sections: LegalSectionData[];
  /** Loading shows skeleton lines; error shows text + Retry (PD-27). Default ready. */
  status?: "ready" | "loading" | "error";
  onRetry?: () => void;
};
