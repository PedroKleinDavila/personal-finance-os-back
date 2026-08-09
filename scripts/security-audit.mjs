import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const allowedScannedExtensions = [".ts", ".js", ".mjs", ".json", ".md", ".yml", ".yaml", ".swift", ".sql", ".env.example"];
const forbiddenRegexes = [
  /PLUGGY_CLIENT_SECRET\s*=\s*.+/i,
  /BROKER_TOKEN_ENCRYPTION_KEY\s*=\s*.+/i,
  /authorization:\s*["'`]?Bearer\s+[A-Za-z0-9._-]+/i,
  /api[_-]?key\s*[:=]\s*["'`][A-Za-z0-9._-]{16,}["'`]/i
];

function listTrackedFiles() {
  const output = execSync("git ls-files", { cwd: repoRoot, stdio: ["ignore", "pipe", "pipe"] }).toString("utf8");
  return output.split("\n").filter(Boolean);
}

function shouldScan(file) {
  const ext = path.extname(file);
  return allowedScannedExtensions.includes(ext) || file === ".env.example";
}

function ensureEnvIsIgnored() {
  const gitIgnorePath = path.join(repoRoot, ".gitignore");
  if (!fs.existsSync(gitIgnorePath)) {
    throw new Error(".gitignore missing in repository root");
  }

  const content = fs.readFileSync(gitIgnorePath, "utf8");
  if (!content.includes(".env")) {
    throw new Error(".gitignore must include .env");
  }
}

function assertNoTrackedEnvFiles(trackedFiles) {
  const trackedEnv = trackedFiles.filter((file) => file.endsWith(".env") || file.startsWith(".env."));
  if (trackedEnv.length > 0) {
    throw new Error(`Tracked env files detected: ${trackedEnv.join(", ")}`);
  }
}

function scanForSecrets(trackedFiles) {
  const findings = [];

  for (const file of trackedFiles) {
    if (!shouldScan(file)) {
      continue;
    }

    const absolute = path.join(repoRoot, file);
    if (!fs.existsSync(absolute) || fs.statSync(absolute).isDirectory()) {
      continue;
    }

    const content = fs.readFileSync(absolute, "utf8");
    for (const regex of forbiddenRegexes) {
      if (regex.test(content)) {
        findings.push({ file, regex: regex.toString() });
      }
    }
  }

  if (findings.length > 0) {
    const formatted = findings.map((finding) => `${finding.file} matched ${finding.regex}`).join("\n");
    throw new Error(`Potential secrets found in tracked files:\n${formatted}`);
  }
}

function main() {
  const trackedFiles = listTrackedFiles();
  ensureEnvIsIgnored();
  assertNoTrackedEnvFiles(trackedFiles);
  scanForSecrets(trackedFiles);
  console.log("Security audit passed.");
}

main();
