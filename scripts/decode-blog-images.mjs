import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, basename } from "node:path";
const src = ".blog-images-b64";
const out = "public/images/blogs";
if (existsSync(src)) {
  mkdirSync(out, { recursive: true });
  for (const f of readdirSync(src)) {
    if (!f.endsWith(".b64")) continue;
    const name = basename(f, ".b64");
    const data = Buffer.from(readFileSync(join(src, f), "utf8"), "base64");
    writeFileSync(join(out, name + ".webp"), data);
    console.log("decoded", name + ".webp", data.length);
  }
}
