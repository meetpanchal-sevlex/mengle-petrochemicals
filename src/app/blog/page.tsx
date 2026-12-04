import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Calendar, ArrowRight, BookOpen } from 'lucide-react';
import { safeSanityFetch } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import { getPageMetadata } from '@/sanity/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/blog', {
    title: 'Industry Insights & Blog | M. Engle Petrochemicals',
    description:
      'Technical fuel specification guides, industrial petroleum market updates, and procurement insights from M. Engle Petrochemicals.',
  });
}

interface PostItem {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt?: string;
  excerpt?: string;
  mainImage?: any;
}

const POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  publishedAt,
  excerpt,
  mainImage
}`;

export default async function BlogPage() {
  const posts = await safeSanityFetch<PostItem[]>(POSTS_QUERY, {}, []);

  return (
    <main className="min-h-screen bg-slate-100 overflow-x-hidden">
      {/* Hero Banner */}
      <section className="relative bg-slate-950 text-white py-14 sm:py-20 border-b border-slate-800 overflow-hidden">
        <img
          src="/images/hero-refinery-1.jpg"
          alt="M. Engle Petrochemicals Insights"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(2, 6, 23, 0.78) 0%, rgba(2, 6, 23, 0.65) 50%, rgba(2, 6, 23, 0.94) 100%)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/80 text-xs font-semibold text-slate-300 mb-4">
            <Link href="/" className="hover:text-amber-400 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-amber-400">Insights &amp; Blog</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Industry <span className="text-amber-400">Insights</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Technical guides, fuel specification updates, and market insights for industrial procurement teams across India.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 sm:p-14 text-center max-w-2xl mx-auto shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2
              className="text-xl sm:text-2xl font-extrabold text-slate-900"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Articles Coming Soon
            </h2>
            <p className="text-sm text-slate-600">
              Our technical team is preparing industrial fuel guides, viscosity charts, and market updates. Publish articles anytime from the CMS Studio.
            </p>
            <div className="pt-2">
              <Link
                href="/#products"
                className="inline-flex items-center gap-2 bg-[#0B1120] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl hover:bg-slate-800 transition-colors"
              >
                <span>Browse Products &amp; Lab Specs</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => {
              const imgBuilder = urlFor(post.mainImage);
              const imgUrl = imgBuilder ? imgBuilder.width(800).height(480).url() : null;

              return (
                <Link
                  key={post._id}
                  href={`/blog/${post.slug.current}`}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col"
                >
                  {imgUrl && (
                    <div className="h-48 overflow-hidden bg-slate-200">
                      <img
                        src={imgUrl}
                        alt={post.mainImage?.alt || post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      {post.publishedAt && (
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 mb-2">
                          <Calendar className="w-3.5 h-3.5 text-amber-500" />
                          <span>
                            {new Date(post.publishedAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                      )}
                      <h2
                        className="text-lg font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug mb-2"
                        style={{ fontFamily: 'var(--font-sora)' }}
                      >
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600">
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
