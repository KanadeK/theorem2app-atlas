import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
const run = (command, args) =>
  execFileSync(command, args, {
    stdio: "inherit",
    shell: process.platform === "win32",
  });
const packageJson = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url)),
);
const version = packageJson.version;
if (
  !existsSync(
    new URL(
      `../dist-release/${packageJson.name}-${version}-web.zip`,
      import.meta.url,
    ),
  )
)
  throw new Error("Missing release archive");
if (
  !readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8").includes(
    `## ${version}`,
  )
)
  throw new Error("CHANGELOG does not contain current version");
const expectedName = execFileSync(
  "git",
  ["config", "--local", "--get", "user.name"],
  { encoding: "utf8" },
).trim();
const expectedEmail = execFileSync(
  "git",
  ["config", "--local", "--get", "user.email"],
  { encoding: "utf8" },
).trim();
const identity = execFileSync(
  "git",
  ["log", "-1", "--format=%an <%ae> | %cn <%ce>"],
  { encoding: "utf8" },
).trim();
if (
  identity !==
  `${expectedName} <${expectedEmail}> | ${expectedName} <${expectedEmail}>`
)
  throw new Error(
    "Latest commit author or committer does not match repository identity",
  );
const markerScan = spawnSync(
  "git",
  [
    "grep",
    "-nE",
    "TODO|FIXME|NotImplemented|placeholder|coming soon|lorem ipsum",
    "--",
    ":!docs/ROADMAP.md",
    ":!scripts/release-check.mjs",
  ],
  { encoding: "utf8" },
);
if (markerScan.status !== 0 && markerScan.status !== 1)
  throw new Error(markerScan.stderr || "Marker scan failed");
if (markerScan.stdout.trim()) throw new Error("Empty-shell marker found");
const status = execFileSync(
  "git",
  ["status", "--short", "--", ":!dist-release"],
  { encoding: "utf8" },
);
if (status.trim()) throw new Error("Working tree is not clean");
run("npm", ["run", "lint"]);
run("npm", ["run", "typecheck"]);
run("npm", ["run", "test:coverage"]);
run("npm", ["run", "test:e2e"]);
run("npm", ["run", "build"]);
console.log("Release checks passed");
