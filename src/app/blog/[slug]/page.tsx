import React, { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import { ArrowLeft, Calendar } from 'lucide-react';
import type { Metadata } from 'next';
import { safeSanityFetch } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

interface PostDetail {
  title: string;
  publishedAt?: string;
  excerpt?: string;
  mainImage?: any;
  body?: any[];
  seoTitle?: string;
  seoDescription?: string;
}

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0] {
  title,
  publishedAt,
  excerpt,
  mainImage,
  body,
  seoTitle,
  seoDescription
}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await safeSanityFetch<PostDetail | null>(POST_QUERY, { slug }, null);
  if (!post) return { title: 'Article | M. Engle Petrochemicals' };

  return {
    title: post.seoTitle || `${post.title} | M. Engle Petrochemicals`,
    description: post.seoDescription || post.excerpt || undefined,
  };
}

async function BlogPostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await safeSanityFetch<PostDetail | null>(POST_QUERY, { slug }, null);

  if (!post) {
    notFound();
  }

  const imgBuilder = urlFor(post.mainImage);
  const heroImg = imgBuilder ? imgBuilder.width(1200).height(640).url() : null;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-amber-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Insights</span>
      </Link>

      {post.publishedAt && (
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-3">
          <Calendar className="w-3.5 h-3.5 text-amber-500" />
          <span>
            {new Date(post.publishedAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
        </div>
      )}

      <h1
        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6"
        style={{ fontFamily: 'var(--font-sora)' }}
      >
        {post.title}
      </h1>

      {heroImg && (
        <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md mb-8">
          <img
            src={heroImg}
            alt={post.mainImage?.alt || post.title}
            className="w-full max-h-[420px] object-cover"
          />
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-5 text-slate-700 leading-relaxed text-sm sm:text-base">
        {post.body && <PortableText value={post.body} />}
      </div>
    </article>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-slate-50 py-10 sm:py-16">
      <Suspense
        fallback={
          <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-4 animate-pulse">
            <div className="h-6 w-32 bg-slate-200 rounded" />
            <div className="h-12 w-3/4 bg-slate-200 rounded" />
            <div className="h-64 w-full bg-slate-200 rounded-2xl" />
          </div>
        }
      >
        <BlogPostContent params={params} />
      </Suspense>
    </main>
  );
}
