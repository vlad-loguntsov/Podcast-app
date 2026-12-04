// Live password strength for sign up, reset and change password (E1-3,
// E1-10, E5-5): one set of rules and labels everywhere. Presentation
// only: it drives the meter and the checklist. The real password policy is
// the developer's (models/), this mirrors it for the prototype.

export type StrengthLevel = "empty" | "weak" | "fair" | "good" | "strong";

export type PasswordStrength = {
  level: StrengthLevel;
  /** "Weak", "Fair", "Good", "Strong"; empty string while nothing is typed. */
  label: string;
  /** What to do next, e.g. "add a symbol for strong". */
  hint: string;
  /** Four meter segments, filled from the left. */
  segments: boolean[];
  rules: { label: string; met: boolean }[];
  /** All required rules met (the symbol is a bonus). */
  acceptable: boolean;
};

const LABELS: Record<StrengthLevel, string> = {
  empty: "",
  weak: "Weak",
  fair: "Fair",
  good: "Good",
  strong: "Strong",
};

export function getPasswordStrength(password: string): PasswordStrength {
  const rules = [
    {
      label: "8+ characters",
      fix: "use 8 or more characters",
      met: password.length >= 8,
    },
    {
      label: "upper and lower case",
      fix: "mix upper and lower case",
      met: /[a-z]/u.test(password) && /[A-Z]/u.test(password),
    },
    { label: "a number", fix: "add a number", met: /\d/u.test(password) },
  ];
  const hasSymbol = /[^A-Za-z0-9]/u.test(password);
  const metCount = rules.filter((rule) => rule.met).length;
  // Anything typed fills at least one (red) segment, so "Weak" is visible.
  const filled =
    password.length > 0 ? Math.max(1, metCount + (hasSymbol ? 1 : 0)) : 0;
  const acceptable = metCount === rules.length;
  let level: StrengthLevel = "empty";
  if (password.length > 0) {
    if (acceptable && hasSymbol) level = "strong";
    else if (acceptable) level = "good";
    else if (metCount === 2) level = "fair";
    else level = "weak";
  }
  const missing = rules.find((rule) => !rule.met);
  let hint = "";
  if (level === "good") hint = "add a symbol for strong";
  else if (missing && level !== "empty") hint = missing.fix;
  return {
    level,
    label: LABELS[level],
    hint,
    segments: [0, 1, 2, 3].map((index) => index < filled),
    rules: rules.map(({ label, met }) => ({ label, met })),
    acceptable,
  };
}
