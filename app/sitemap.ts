// app/sitemap.ts - served automatically at /sitemap.xml
//
// Insights posts are derived from the content registry (lib/insights/posts.ts)
// so new articles appear here without touching this file.
// Deliberately excluded: /ai-readiness/result/[id] (personal results, noindex)
// and /pricingdata (internal machine-readable page).
//
// lastModified uses real dates (bump SITE_UPDATED when static pages change
// substantively; posts use their own dateModified). A sitemap where every URL
// "changed today" on every request teaches crawlers to ignore the field.

import { MetadataRoute } from 'next'
import { posts } from '@/lib/insights/posts'

const BASE_URL = 'https://www.creative-milk.com.au'

// Last substantive update to the static marketing pages.
const SITE_UPDATED = new Date('2026-08-13')

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    // ── Core pages ──────────────────────────────────────────────
    { url: BASE_URL, lastModified: new Date('2026-09-09'), changeFrequency: 'monthly', priority: 1.0 },
    { url: `${BASE_URL}/specialised-websites`, lastModified: new Date('2026-09-09'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/what-we-build`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/services`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/pricing`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/process`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/clients`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/work`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/insights`, lastModified: new Date('2026-12-01'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/tools`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: SITE_UPDATED, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE_URL}/privacy`, lastModified: SITE_UPDATED, changeFrequency: 'yearly', priority: 0.3 },

    // ── Industry verticals ───────────────────────────────────────
    { url: `${BASE_URL}/for/professional-services`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/for/law-firms`, lastModified: new Date('2026-11-01'), changeFrequency: 'monthly', priority: 0.7 },

    // ── Geo landing pages ──────────────────────────────────────────
    { url: `${BASE_URL}/ai-consulting-melbourne`, lastModified: new Date('2026-11-02'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/ai-automation-melbourne`, lastModified: new Date('2026-12-01'), changeFrequency: 'monthly', priority: 0.9 },

    // ── Legacy insights pages ────────────────────────────────────
    // Live static routes under app/insights/ that are not in the posts
    // registry, so the registry-derived entries below miss them. No
    // lastModified: the real edit dates are not recorded anywhere.
    { url: `${BASE_URL}/insights/blog-07-ai-construction`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE_URL}/insights/blog-08-choose-ai-consultant`, changeFrequency: 'yearly', priority: 0.6 },

    // ── Conversion / lead gen ────────────────────────────────────
    { url: `${BASE_URL}/ai-readiness`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/opportunity-cost`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    // Demoted from priority 0.9 / weekly: the advertised cohort (7 August 2026)
    // has passed. Restore the higher priority when a future cohort is dated.
    { url: `${BASE_URL}/events/workshop-melbourne`, lastModified: new Date('2026-11-02'), changeFrequency: 'monthly', priority: 0.4 },

    // ── Members area ─────────────────────────────────────────────
    { url: `${BASE_URL}/members/upgrade`, lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.6 },
  ]

  const insightPosts: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/insights/${post.slug}`,
    lastModified: new Date(post.dateModified),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...insightPosts]
}
