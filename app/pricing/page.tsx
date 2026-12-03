import { staticMetadata } from '@/lib/seo'
import Link from 'next/link'
import { engagements, planningRate } from '@/lib/content'
export default function Pricing() {
  return <section className="section wrap inner">
    <div className="eyebrow">PRICING</div><h1>Budget for your <em>project.</em></h1>
    <p className="lead">Use €{planningRate} per hour to estimate consulting and development time. These examples are planning budgets. Your quote depends on the scope and systems involved.</p>
    <div className="cards prices">{engagements.map(plan => <article className="servicecard" key={plan.name}>
      <h2>{plan.name}</h2><strong className="amount">€{plan.hours * planningRate}</strong>
      <small>{plan.hours} hours at €{planningRate}/hour</small><p>{plan.description}</p>
      <ul>{plan.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
      <Link className="btn secondary" href={'/contact/?engagement='+encodeURIComponent(plan.name)}>Scope {plan.name.toLowerCase()}</Link>
    </article>)}</div>
    <h2>What shapes the estimate?</h2><p className="lead">A change to an existing flow can fit into a short engagement. A portal with multiple user roles, data migration or third-party integration needs separate estimates for design, implementation and testing. The figures above cover engineering time only.</p>
  </section>
}

export const metadata = staticMetadata('/pricing/')
