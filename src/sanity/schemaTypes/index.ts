import { type SchemaTypeDefinition } from 'sanity';
import { seoSettingsType } from './seoSettings';
import { pageSeoType } from './pageSeo';
import { postType } from './post';
import { siteContentType } from './siteContent';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [seoSettingsType, pageSeoType, postType, siteContentType],
};
