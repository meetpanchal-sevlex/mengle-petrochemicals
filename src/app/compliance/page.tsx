import React from 'react';
import type { Metadata } from 'next';
import ComplianceClient from '@/components/compliance/ComplianceClient';
import { safeSanityFetch } from '@/sanity/lib/client';
import { getPageMetadata } from '@/sanity/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/compliance', {
    title: 'Compliance & Statutory Licenses | M. Engle Petrochemicals',
    description:
      'Verify M. Engle Petrochemicals PESO Authorisation, Udyam MSME Registration, and GST compliance credentials for risk-free industrial fuel procurement.',
  });
}

export default async function CompliancePage() {
  const data = await safeSanityFetch<{ complianceIntro?: string } | null>(
    `*[_type == "siteContent"][0]{ complianceIntro }`,
    {},
    null
  );

  return <ComplianceClient intro={data?.complianceIntro} />;
}
