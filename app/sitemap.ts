import type { MetadataRoute } from 'next'
import { canonicalPaths, siteOrigin } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return canonicalPaths.map(path => ({ url: siteOrigin + path }))
}
