import { defineField, defineType } from 'sanity';

export const seoSettingsType = defineType({
  name: 'seoSettings',
  title: 'Global SEO & Tracking',
  type: 'document',
  fields: [
    defineField({
      name: 'ga4MeasurementId',
      title: 'Google Analytics 4 / Tag ID',
      description: 'Paste your GA4 Measurement ID (G-XXXXXXXXXX) or Google Tag ID (GTM-XXXXXXXX)',
      type: 'string',
    }),
    defineField({
      name: 'gscVerificationCode',
      title: 'Google Search Console Verification Code',
      description: 'Only the content="..." token from the GSC HTML meta tag',
      type: 'string',
    }),
    defineField({
      name: 'defaultMetaTitle',
      title: 'Default Site Title',
      type: 'string',
      initialValue: 'M. Engle Petrochemicals | Industrial Oil & Chemical Solutions',
    }),
    defineField({
      name: 'defaultMetaDescription',
      title: 'Default Meta Description',
      type: 'text',
      rows: 3,
      initialValue:
        'M. Engle Petrochemicals is a PESO-authorized supplier of Light Diesel Oil (LDO), Furnace Oil, Solvents (MTO, C9, C10), Base Oils, and Aromatic Petrochemicals across India.',
    }),
    defineField({
      name: 'defaultKeywords',
      title: 'Default SEO Keywords',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'ogImage',
      title: 'Default Social Share Image (WhatsApp / LinkedIn)',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
});
