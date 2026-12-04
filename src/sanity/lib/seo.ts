import type { Metadata } from 'next';
import { safeSanityFetch } from './client';

interface PageSeoDoc {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
}

const PAGE_SEO_QUERY = `*[_type == "pageSeo" && pagePath == $pagePath][0] {
  metaTitle,
  metaDescription,
  keywords
}`;

export async function getPageMetadata(
  pagePath: string,
  defaults: { title: string; description: string }
): Promise<Metadata> {
  const override = await safeSanityFetch<PageSeoDoc | null>(
    PAGE_SEO_QUERY,
    { pagePath },
    null
  );

  const title = override?.metaTitle || defaults.title;
  const description = override?.metaDescription || defaults.description;

  return {
    title,
    description,
    keywords: override?.keywords?.length ? override.keywords : undefined,
    openGraph: {
      title,
      description,
    },
  };
}
