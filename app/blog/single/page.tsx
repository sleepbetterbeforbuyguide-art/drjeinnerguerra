import type { Metadata } from 'next';
import BlogArticleView from '@/components/BlogArticleView';
import { blogPosts } from '@/lib/blogPosts';

const flagshipPost = blogPosts[0];

export const metadata: Metadata = {
  title: flagshipPost.title,
  description: flagshipPost.metaDescription,
  keywords: flagshipPost.keywords,
};

export default function BlogSingle() {
  return <BlogArticleView post={flagshipPost} />;
}
