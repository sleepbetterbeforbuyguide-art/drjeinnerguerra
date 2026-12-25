import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ReviewArticleView from '@/components/ReviewArticleView';
import { dentalReviews, getDentalReviewBySlug } from '@/lib/reviews';
import { buildPageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return dentalReviews.map((review) => ({
    slug: review.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const review = getDentalReviewBySlug(slug);

  if (!review) {
    return {
      title: 'Review Not Found',
    };
  }

  return buildPageMetadata({
    title: review.metaTitle,
    absoluteTitle: true,
    description: review.metaDescription,
    path: `/reviews/${review.slug}`,
    keywords: review.keywords,
    type: 'article',
    image: review.ogImage || review.image,
  });
}

export default async function ReviewPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const review = getDentalReviewBySlug(slug);

  if (!review) {
    notFound();
  }

  return <ReviewArticleView review={review} />;
}
