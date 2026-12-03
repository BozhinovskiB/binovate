import { pageMetadata } from '@/lib/seo'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {cases} from '@/lib/content'

type Route = {params: Promise<{slug:string}>}

async function projectFor({params}: Route) {
  const {slug} = await params
  return cases.find(project => project.slug === slug) ?? notFound()
}

export function generateStaticParams() {
  return cases.map(({slug}) => ({slug}))
}

export async function generateMetadata(route: Route) {
  const project = await projectFor(route)
  return pageMetadata('/work/'+project.slug+'/', project.name, project.description)
}

export default async function CaseStudy(route: Route) {
  const project = await projectFor(route)
  const sample = project.category === 'Training samples'
  const pdfFile = project.slug + '.pdf'
  const pdf = await readFile(path.join(process.cwd(), 'public/portfolio', pdfFile))
  return <article className="section wrap inner study">
    <Link className="breadcrumb" href="/customers">Customer portfolio</Link>
    <div className="eyebrow">{project.category}</div>
    <h1>{project.name}</h1><p className="lead">{project.description}</p>
    <dl><dt>{sample ? 'Discipline' : 'Project role'}</dt><dd>{project.role}</dd></dl>
    <section><h2>{sample ? 'Audience' : 'The challenge'}</h2><p>{project.context}</p></section>
    <section><h2>{sample ? 'Inside the guide' : 'How it works'}</h2><p>{project.approach}</p><ul>{project.details.map(item => <li key={item}>{item}</li>)}</ul></section>
    <section><h2>{sample ? 'Using the guide' : project.slug === 'banking-contact-center' ? 'Intended outcome' : 'Outcome'}</h2><p>{project.outcome}</p></section>
    <a className="btn primary" href={'data:application/pdf;base64,'+pdf.toString('base64')} download={pdfFile}>Download {sample ? 'staff guide' : 'case study'} (PDF)</a>
  </article>
}
