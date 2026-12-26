import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, basename } from "node:path";
function decodeDir(src, out) {
  if (!existsSync(src)) return;
  mkdirSync(out, { recursive: true });
  for (const f of readdirSync(src)) {
    if (!f.endsWith(".b64")) continue;
    const name = basename(f, ".b64");
    const data = Buffer.from(readFileSync(join(src, f), "utf8"), "base64");
    writeFileSync(join(out, name + ".webp"), data);
    console.log("decoded", name + ".webp", data.length);
  }
}
decodeDir(".blog-images-b64", "public/images/blogs");
decodeDir(".homepage-images-b64", "public/images/homepage");
