export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-11-01';

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '2zv1008l';

export const isSanityConfigured = Boolean(
  projectId && /^[a-z0-9-]+$/.test(projectId)
);
