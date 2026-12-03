import { pageMetadata } from '@/lib/seo'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {solutions} from '@/lib/solutions'

type Route = {params: Promise<{slug:string}>}
async function lookup({params}:Route) {
  const {slug} = await params
  return solutions.find(item => item.slug === slug) ?? notFound()
}
export function generateStaticParams() {return solutions.map(({slug}) => ({slug}))}
export async function generateMetadata(route:Route) {const item = await lookup(route); return pageMetadata('/solutions/'+item.slug+'/', item.name, item.summary)}

export default async function Solution(route:Route) {
  const item = await lookup(route)
  return <article className="section wrap inner study">
    <Link className="breadcrumb" href="/solutions">Solutions</Link>
    <h1>{item.name}</h1><p className="lead">{item.summary}</p>
    {item.steps.map(([name,text]) => <section key={name}><h2>{name}</h2><p>{text}</p></section>)}
    <section><h2>Example workflow</h2><p>{item.example}</p></section>
    <Link className="btn primary" href="/contact">Discuss your requirements</Link>
  </article>
}
