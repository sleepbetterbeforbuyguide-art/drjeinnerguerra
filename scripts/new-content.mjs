#!/usr/bin/env node
// Naya review/blog bina coding ke shuru karo:
//   node scripts/new-content.mjs review <slug>   -> content/reviews/<slug>.json
//   node scripts/new-content.mjs blog <slug>     -> content/blogs/<slug>.json
// Template copy hota hai, slug + aaj ki date khud bhar jati hai.
// Phir sirf JSON ke fields bharo — page, sitemap, schema, metadata,
// internal linking sab automatic hai. Guide: CONTENT-GUIDE.md
import fs from 'node:fs';
import path from 'node:path';

const [type, slug] = process.argv.slice(2);

if (!['review', 'blog'].includes(type) || !slug) {
  console.error('Usage: node scripts/new-content.mjs review <slug>');
  console.error('       node scripts/new-content.mjs blog <slug>');
  console.error('Example: node scripts/new-content.mjs review prodentim-reviews');
  process.exit(1);
}

if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error(`Slug "${slug}" galat hai. Sirf chhote akshar, number aur hyphen use karo, jaise "best-oral-probiotic".`);
  process.exit(1);
}

const root = process.cwd();
const templatePath = path.join(root, 'content', 'templates', `${type}-template.json`);
const outDir = path.join(root, 'content', type === 'review' ? 'reviews' : 'blogs');
const outPath = path.join(outDir, `${slug}.json`);

if (fs.existsSync(outPath)) {
  console.error(`File pehle se hai: ${path.relative(root, outPath)} — overwrite nahi karunga.`);
  process.exit(1);
}

const today = new Date();
const iso = today.toISOString().slice(0, 10);
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const data = JSON.parse(fs.readFileSync(templatePath, 'utf8'));
data.slug = slug;
if (type === 'review') {
  data.publishedDateIso = iso;
  data.updatedDateIso = iso;
  data.updatedDate = `${monthNames[today.getMonth()]} ${today.getFullYear()}`;
  data.officialUrl = `/order/${slug.replace(/-reviews$/, '')}/`;
} else {
  data.dateIso = iso;
  data.dateDay = String(today.getDate());
  data.dateMonth = monthShort[today.getMonth()];
  data.dateFull = `${monthNames[today.getMonth()]} ${today.getDate()}, ${today.getFullYear()}`;
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(data, null, 2) + '\n');

console.log(`Ban gaya: ${path.relative(root, outPath)}`);
console.log('Ab sirf JSON fields bharo. Page, sitemap, schema, metadata aur related links automatic hain.');
if (type === 'review') {
  const orderSlug = slug.replace(/-reviews$/, '');
  console.log(`Affiliate link ke liye content/order-links.json mein "${orderSlug}": "<official affiliate URL>" add karna mat bhoolna.`);
}
console.log('Publish se pehle: npm run build (galti hogi to clear error milega). Guide: CONTENT-GUIDE.md');
