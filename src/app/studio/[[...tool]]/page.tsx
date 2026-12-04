'use client';

import React from 'react';
import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';
import { isSanityConfigured } from '@/sanity/env';

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen bg-[#0B1120] text-white flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            CMS Setup Pending
          </div>
          <h1 className="text-2xl font-extrabold" style={{ fontFamily: 'var(--font-sora)' }}>
            Connect Your Sanity Project ID
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Set <code className="text-amber-400 bg-slate-950 px-1.5 py-0.5 rounded">NEXT_PUBLIC_SANITY_PROJECT_ID</code> in your environment variables (`.env.local` and Vercel Project Settings) to activate the live CMS dashboard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative z-50">
      <NextStudio config={config} />
    </div>
  );
}
