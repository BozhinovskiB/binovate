import type { Metadata } from 'next'
import { cases, services } from './content'
import { solutions } from './solutions'

export const siteOrigin = new URL(
    process.env.SITE_URL || 'https://binovate.mk'
).origin

const pages = {
  '/': ['Dynamics 365 & Power Platform consulting', 'Binovate builds CRM systems, Power Apps and automated workflows. Explore our integration services, project examples and pricing.'],
  '/about/': ['About our nearshore software team', 'Meet the consultancy behind Binovate’s Dynamics 365 implementations, custom applications, migrations and managed support.'],
  '/contact/': ['Contact our consulting team', 'Describe your workflow, send a project inquiry to Binovate or download a brief for your team.'],
  '/customers/': ['Dynamics 365 & Power Platform case studies', 'Explore banking, investment management and public health projects. Download case studies and a SharePoint staff training sample.'],
  '/pricing/': ['Consulting and development pricing', 'Compare example budgets for discovery, implementation and ongoing support for Dynamics 365 and Power Platform projects.'],
  '/solutions/': ['Business automation solutions', 'Explore supplier invoice processing, cloud flow troubleshooting, sales automation and customer self-service with Microsoft Power Platform.'],
  '/tools/': ['Automation savings calculator & workflow demo', 'Estimate the annual value of time saved through automation and try an interactive lead qualification workflow.'],
} as const

export const canonicalPaths = [
  ...Object.keys(pages),
  ...services.map(({slug}) => '/services/' + slug + '/'),
  ...solutions.map(({slug}) => '/solutions/' + slug + '/'),
  ...cases.map(({slug}) => '/work/' + slug + '/'),
]

export function pageMetadata(path: string, name: string, description: string): Metadata {
  const title = name + ' | Binovate'
  const url = siteOrigin + path
  const image = siteOrigin + '/brand/social-card.png'
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: 'Binovate', title, description, url, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export function staticMetadata(path: keyof typeof pages) {
  const [name, description] = pages[path]
  return pageMetadata(path, name, description)
}
