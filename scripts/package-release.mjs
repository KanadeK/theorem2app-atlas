import { createWriteStream, existsSync } from "node:fs";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import archiver from "archiver";

const packageJson = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url)),
);
const slug = packageJson.name;
const version = packageJson.version;
const release = new URL("../dist-release/", import.meta.url);
await rm(release, { recursive: true, force: true });
await mkdir(release, { recursive: true });
const folder = new URL(
  `../dist-release/${slug}-${version}-web/`,
  import.meta.url,
);
await cp(new URL("../dist/", import.meta.url), folder, { recursive: true });
const archivePath = new URL(
  `../dist-release/${slug}-${version}-web.zip`,
  import.meta.url,
);
const stream = createWriteStream(archivePath);
const archive = archiver("zip", { zlib: { level: 9 } });
archive.pipe(stream);
archive.directory(fileURLToPath(folder), false);
await new Promise((resolve, reject) => {
  stream.on("close", resolve);
  archive.on("error", reject);
  archive.finalize();
});
if (!existsSync(archivePath))
  throw new Error("Release archive was not created");
const bytes = await readFile(archivePath);
const checksum = createHash("sha256").update(bytes).digest("hex");
await writeFile(
  new URL("../dist-release/SHA256SUMS.txt", import.meta.url),
  `${checksum}  ${slug}-${version}-web.zip\n`,
);
console.log(`Packaged ${slug}-${version}-web.zip (${bytes.length} bytes)`);
