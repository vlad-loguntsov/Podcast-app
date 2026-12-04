import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { check, format, getFileInfo } from "prettier";

const code = /\.(?:[cm]?[jt]sx?|[cm]?json|css|scss|sass|less|ya?ml|html)$/iu;
const skip = new Set([
  ".git",
  ".foundry",
  "node_modules",
  "dist",
  "storybook-static",
  "coverage",
]);
const cwd = process.cwd();

async function projectFiles(directory) {
  const dirs = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    dirs.map((entry) => {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory())
        return skip.has(entry.name) ? [] : projectFiles(path);
      return entry.isFile() && code.test(entry.name) ? [path] : [];
    }),
  );
  return files.flat();
}

try {
  const writing = process.argv[2] === "--write";
  const fingerprint = JSON.parse(
    await readFile(".foundry/fingerprint.json", "utf8"),
  );
  const files = writing ? process.argv.slice(3) : await projectFiles(cwd);
  const failures = [];
  for (const filepath of files.sort()) {
    const path = relative(cwd, filepath).split(sep).join("/");
    if (
      isAbsolute(path) ||
      path.startsWith("../") ||
      !code.test(path) ||
      path.split("/").some((part) => skip.has(part))
    )
      continue;
    const bytes = await readFile(filepath);
    if (
      fingerprint.files[path] ===
      createHash("sha256").update(bytes).digest("hex")
    )
      continue;
    const { inferredParser } = await getFileInfo(filepath, {
      resolveConfig: false,
    });
    if (!inferredParser) continue;
    const source = bytes.toString();
    if (writing) {
      const formatted = await format(source, { filepath });
      if (formatted !== source) await writeFile(filepath, formatted);
    } else if (!(await check(source, { filepath }))) failures.push(path);
  }
  if (failures.length)
    throw Error("Prettier formatting required:\n" + failures.join("\n"));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
