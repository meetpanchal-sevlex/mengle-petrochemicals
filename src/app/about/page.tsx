import React from 'react';
import type { Metadata } from 'next';
import AboutClient, { AboutContentData } from '@/components/about/AboutClient';
import { safeSanityFetch } from '@/sanity/lib/client';
import { getPageMetadata } from '@/sanity/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/about', {
    title: 'About Us | M. Engle Petrochemicals',
    description:
      'Learn about M. Engle Petrochemicals, our Ahmedabad & Indore supply hubs, PESO-compliant bulk tanker logistics, and certified industrial fuel & solvent range.',
  });
}

export default async function AboutPage() {
  const content = await safeSanityFetch<AboutContentData | null>(
    `*[_type == "siteContent"][0]{
      aboutPageHeadline,
      aboutPageOverview,
      aboutMission,
      aboutVision
    }`,
    {},
    null
  );

  return <AboutClient content={content} />;
}
