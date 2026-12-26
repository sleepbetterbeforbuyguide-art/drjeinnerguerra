# Content Guide — Naya Review / Blog Bina Coding Ke

Is website par naya content publish karna matlab **sirf ek JSON file add karna**.
Page route, sitemap entry, title/meta, schema (Product/Review/FAQ/Article),
breadcrumb, hub listing aur related-post internal linking — sab automatic hai.
Component ya route code chhoone ki zaroorat nahi hai.

## Naya review add karna

```bash
node scripts/new-content.mjs review <product>-reviews
# example: node scripts/new-content.mjs review prodentim-reviews
```

Ye `content/reviews/<product>-reviews.json` bana dega (template se, slug aur
aaj ki date bhari hui). Phir:

1. JSON ke saare fields bharo. Template: `content/templates/review-template.json`
   (har field ka example wahi hai). Zaroori fields missing hon to build clear
   error dega — live site par aadha page nahi jayega.
2. Images `public/images/reviews/<product>/` mein rakho aur JSON mein path do
   (`image`, `ogImage`, pricing tier images). Har image ka `imageAlt` likho.
3. Affiliate link: `content/order-links.json` mein ek line add karo —
   `"<product>": "<official affiliate URL>"`. Review mein `officialUrl`
   hamesha `/order/<product>/` rakho (direct affiliate link kabhi mat lagao).
4. `pricingTiers` mein real prices rakho — schema ki low/high price yahin se
   banti hai. Price badle to sirf yahi update karo.
5. Dates: `publishedDateIso` / `updatedDateIso` `YYYY-MM-DD` format mein.
   `updatedDate` display ke liye hai, jaise "December 2026". Future date kabhi nahi.

Review apne aap yahan dikhega: `/reviews/<slug>/`, reviews hub `/reviews/`,
sitemap, aur related blogs ke sidebar mein (jinka `relatedReviewSlug` ye slug hai).

## Naya blog add karna

```bash
node scripts/new-content.mjs blog <blog-slug>
```

Ye `content/blogs/<blog-slug>.json` bana dega. Fields bharo
(template: `content/templates/blog-template.json`):

- `title`, `metaDescription` (150–160 characters), `keywords`, `category`
- `dateIso` (`YYYY-MM-DD`) — sitemap/schema date yahin se aati hai.
  Update karo to `updatedDateIso` add kar do.
- `image` (`public/images/...` mein rakho) + `imageAlt`
- `relatedReviewSlug`: jis review se ye blog juda hai uska slug — isse blog
  se review ko CTA link aur review page par ye blog related list mein
  automatic aa jata hai. Review se na juda ho to ye field hata do.
- `sections`: heading + paragraphs (+ optional bullets). Kam se kam
  800–1,200 words rakho, thin content index nahi hota.

Blog apne aap yahan dikhega: `/blog/<slug>/`, blog hub `/blog/`, homepage
latest guides, sitemap, aur related posts lists mein (same review cluster >
same category > shared keywords ke order mein).

## Publish checklist

- [ ] Title/metaDescription mein main keyword, USA English spelling
- [ ] Affiliate disclosure review ke top par hai (template structure mein hai)
- [ ] Koi disease cure/treat claim nahi — "supports", "may help" language
- [ ] Price, guarantee, ingredients official site se verify kiye, date sahi hai
- [ ] FAQs real search questions hain (5–11)
- [ ] Images sahi folder mein, alt text ke saath
- [ ] `npm run build` pass hota hai (validation errors yahi pakdega)
- [ ] Merge/deploy ke baad Search Console mein sitemap submit +
      naye page par Request Indexing

## Kaun si file kya karti hai (coding sirf yahan hai, roz nahi)

| File | Kaam |
|---|---|
| `content/reviews/*.json` | Har review ka pura content |
| `content/blogs/*.json` | Har blog ka pura content |
| `content/order-links.json` | Affiliate links (`/order/<slug>/` redirect) |
| `content/templates/` | Naye content ke templates |
| `scripts/new-content.mjs` | Template se nayi file banata hai |
| `lib/reviews.ts`, `lib/blogPosts.ts` | Content load + validation + related linking |
| `components/ReviewArticleView.tsx`, `BlogArticleView.tsx` | Page design + schema (data se banta hai) |
| `app/sitemap.ts` | Sitemap (content se automatic) |

## Muse / future sessions ke liye note

Naya content matlab sirf JSON file. Pehle ye guide aur template padho,
phir file banao, `npm run build` se verify karo, branch + PR kholo.
Component code tabhi chhuo jab design ya naya field type chahiye ho.
