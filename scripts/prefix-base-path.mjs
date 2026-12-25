import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve(process.cwd(), 'out');
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');

fs.writeFileSync(path.join(outDir, '.nojekyll'), '');

if (!basePath) {
  console.log('No NEXT_PUBLIC_BASE_PATH set; keeping root-relative asset paths.');
  process.exit(0);
}

const targets = new Set(['.html', '.js', '.txt']);

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (targets.has(path.extname(entry.name))) {
      let content = fs.readFileSync(full, 'utf8');
      const updated = content
        .replace(/(["'])(\/(?:images|css|js)\/)/g, (m, q, p) =>
          p.startsWith(`${basePath}/`) ? m : `${q}${basePath}${p}`
        )
        .replace(/url\((["']?)(\/images\/)/g, (m, q, p) =>
          p.startsWith(`${basePath}/`) ? m : `url(${q}${basePath}${p}`
        );
      if (updated !== content) {
        fs.writeFileSync(full, updated, 'utf8');
      }
    }
  }
}

walk(outDir);
console.log(`Prefixed static asset paths in out/ with ${basePath}`);
