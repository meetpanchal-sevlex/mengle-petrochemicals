import React from 'react';
import type { Metadata } from 'next';
import HomeClient, { SiteContentData } from '@/components/home/HomeClient';
import { safeSanityFetch } from '@/sanity/lib/client';
import { getPageMetadata } from '@/sanity/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/', {
    title: 'M. Engle Petrochemicals | Industrial Oil & Chemical Solutions',
    description:
      'M. Engle Petrochemicals (M. Engle Traders) is a PESO-authorized supplier of Light Diesel Oil (LDO), Furnace Oil, Solvents (MTO, C9, C10), Base Oils, and Aromatic Petrochemicals across India.',
  });
}

export default async function HomePage() {
  const siteContent = await safeSanityFetch<SiteContentData | null>(
    `*[_type == "siteContent"][0]{
      heroBadge,
      heroTitleTop,
      heroTitleAccent,
      heroSubtitle,
      heroDescription,
      aboutPreviewHeading,
      aboutPreviewText
    }`,
    {},
    null
  );

  return <HomeClient siteContent={siteContent} />;
}
