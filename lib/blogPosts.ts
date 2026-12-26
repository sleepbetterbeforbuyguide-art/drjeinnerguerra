import fs from 'node:fs';
import path from 'node:path';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  category: string;
  readTime: string;
  dateDay: string;
  dateMonth: string;
  dateFull: string;
  dateIso: string;
  image: string;
  imageAlt: string;
  relatedReviewSlug?: string;
  relatedReviewLabel?: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  keyTakeaway: string;
}

function loadBlogPostsFromDisk(): BlogPost[] {
  const dir = path.join(process.cwd(), 'content', 'blogs');
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.json'))
    .sort();

  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    return JSON.parse(raw) as BlogPost;
  });

  // Sort newest first by ISO date (falls back cleanly to slug order on tie)
  return posts.sort((a, b) => (b.dateIso || '').localeCompare(a.dateIso || ''));
}

export const blogPosts: BlogPost[] = loadBlogPostsFromDisk();

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
