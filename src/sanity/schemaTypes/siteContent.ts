import { defineField, defineType } from 'sanity';

export const siteContentType = defineType({
  name: 'siteContent',
  title: 'Website Page Content',
  type: 'document',
  fields: [
    defineField({
      name: 'heroBadge',
      title: 'Homepage Hero — Top Badge',
      type: 'string',
      initialValue: 'PESO AUTHORIZED & UDYAM REGISTERED SUPPLIER',
    }),
    defineField({
      name: 'heroTitleTop',
      title: 'Homepage Hero — Title Line 1',
      type: 'string',
      initialValue: 'Industrial Oil &',
    }),
    defineField({
      name: 'heroTitleAccent',
      title: 'Homepage Hero — Title Accent Line',
      type: 'string',
      initialValue: 'Chemical Solutions',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Homepage Hero — Subtitle',
      type: 'string',
      initialValue: 'Powering Industry. Delivering Performance.',
    }),
    defineField({
      name: 'heroDescription',
      title: 'Homepage Hero — Description',
      type: 'text',
      rows: 3,
      initialValue:
        'Delivering lab-tested industrial fuels, base oils, and specialty solvents with uncompromising consistency and pan-India logistics.',
    }),
    defineField({
      name: 'aboutPreviewHeading',
      title: 'Homepage About Preview — Heading',
      type: 'string',
      initialValue: 'Trusted Industrial Oil & Chemical Partner',
    }),
    defineField({
      name: 'aboutPreviewText',
      title: 'Homepage About Preview — Summary',
      type: 'text',
      rows: 3,
      initialValue:
        'M. Engle Petrochemicals delivers dependable wholesale sourcing of industrial fuels, base stocks, and specialty solvents across India—combining verifiable lab specifications with seamless tanker and barrel logistics.',
    }),
    defineField({
      name: 'aboutPageHeadline',
      title: 'About Page — Hero Headline',
      type: 'string',
      initialValue: 'Powering Industry With Uncompromising Quality',
    }),
    defineField({
      name: 'aboutPageOverview',
      title: 'About Page — Company Overview',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'aboutMission',
      title: 'About Page — Our Mission',
      type: 'text',
      rows: 3,
      initialValue:
        'Simplifying petroleum procurement with dependable supply, professional service, and certified quality that keeps industrial plants running smoothly.',
    }),
    defineField({
      name: 'aboutVision',
      title: 'About Page — Our Vision',
      type: 'text',
      rows: 3,
      initialValue:
        "To be India's most trusted petroleum distributor, recognized for regulatory integrity, product consistency, and long-term industrial partnerships.",
    }),
    defineField({
      name: 'complianceIntro',
      title: 'Compliance Page — Hero Subtitle',
      type: 'text',
      rows: 2,
      initialValue:
        'Full PESO licensing, Udyam MSME registration, and GST verification for risk-free industrial petroleum procurement across India.',
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Website Page Content (Home, About, Compliance)',
      };
    },
  },
});
