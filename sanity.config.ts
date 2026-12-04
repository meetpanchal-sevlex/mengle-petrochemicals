'use client';

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { apiVersion, dataset, projectId } from './src/sanity/env';
import { schema } from './src/sanity/schemaTypes';

export default defineConfig({
  basePath: '/studio',
  projectId: projectId || 'placeholder',
  dataset,
  title: 'M. Engle Petrochemicals CMS',
  schema,
  plugins: [structureTool()],
});
