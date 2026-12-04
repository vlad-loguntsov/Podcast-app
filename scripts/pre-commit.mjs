import { run, runBin } from './runtime.mjs';
import { checkScope } from './check-scope.mjs';
try {
  // Loaded on use: they need the project's installed TypeScript (L115).
  const notes = await import('./design-notes.mjs');
  checkScope();
  // lint-staged hides unstaged hunks and restages the formatter's changes.
  runBin('lint-staged', ['--concurrent', 'false']);
  // Facts come from the staged code; the refreshed notes are staged before the scope check sees them.
  notes.refreshStaged();
  checkScope();
  run(process.execPath,['scripts/check-domains.mjs']);
  run(process.execPath,['scripts/check-params.mjs','--staged']);
  // Lists custom components (+ marks those new since HEAD) before failing.
  const staged = notes.indexSource();
  (await import('./check-props.mjs')).reportProject(staged);
  (await import('./check-styles.mjs')).reportStyles(staged);
  const checks = await import('./check-custom.mjs');
  checks.report(process.cwd(), undefined, staged);
  checks.reportUiText(staged);
  // Fails on missing/malformed notes; lists drafts and notes changed since approval.
  notes.report(staged);
  // Stage the README after lint-staged restores any unstaged user edits.
  notes.syncBuilt(process.cwd(), notes.indexSource(), true);
} catch(error) { console.error(error.message); process.exitCode=1; }
