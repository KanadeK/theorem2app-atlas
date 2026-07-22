import { createReadStream } from "node:fs";
import { access, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import unzipper from "unzipper";

const packageJson = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url)),
);
const archive = new URL(
  `../dist-release/${packageJson.name}-${packageJson.version}-web.zip`,
  import.meta.url,
);
const directory = await mkdtemp(join(tmpdir(), "theorem2app-atlas-release-"));
try {
  await createReadStream(archive)
    .pipe(unzipper.Extract({ path: directory }))
    .promise();
  const indexPath = join(directory, "index.html");
  await access(indexPath);
  const index = await readFile(indexPath, "utf8");
  if (!index.includes('<div id="root"></div>'))
    throw new Error("Archive does not contain the application entry point");
  console.log(`Verified archive extraction in ${directory}`);
} finally {
  await rm(directory, { recursive: true, force: true });
}
