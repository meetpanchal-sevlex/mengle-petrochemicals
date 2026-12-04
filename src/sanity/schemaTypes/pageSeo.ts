import { defineField, defineType } from 'sanity';

export const pageSeoType = defineType({
  name: 'pageSeo',
  title: 'Page SEO Overrides',
  type: 'document',
  fields: [
    defineField({
      name: 'pagePath',
      title: 'Page Route',
      type: 'string',
      options: {
        list: [
          { title: 'Home (/)', value: '/' },
          { title: 'About Us (/about)', value: '/about' },
          { title: 'Compliance (/compliance)', value: '/compliance' },
          { title: 'Price List (/price-list)', value: '/price-list' },
          { title: 'Contact (/contact)', value: '/contact' },
          { title: 'Blog (/blog)', value: '/blog' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      validation: (Rule) => Rule.max(70).warning('Keep meta titles under 60-70 characters for best Google display.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.max(165).warning('Keep meta descriptions under 155-165 characters.'),
    }),
    defineField({
      name: 'keywords',
      title: 'Focus Keywords',
      type: 'array',
      of: [{ type: 'string' }],
    }),
  ],
  preview: {
    select: {
      title: 'pagePath',
      subtitle: 'metaTitle',
    },
  },
});
