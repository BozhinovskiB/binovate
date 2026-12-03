import { staticMetadata } from '@/lib/seo'
import Link from 'next/link'


export default function About() {
  return <article className="section wrap inner">
    <div className="eyebrow">ABOUT BINOVATE</div>
    <div className="about-opening">
      <div><h1>A small team for complex <em>business systems.</em></h1>
        <p className="lead">Binovate is a growing nearshore software consultancy specialising in Dynamics 365 and Microsoft Power Platform. You work directly with the people who design, build and support your solution.</p>
      </div>
      <figure><img src="/team-workshop.webp" width="1400" height="933" alt="Illustration of four software consultants reviewing a design together"/></figure>
    </div>
    <div className="study about-copy">
      <h2>Software built around the work</h2>
      <p>We start with the task your team needs to finish. That might mean giving an adviser one reliable customer record, letting a field worker update a job from a phone, or connecting a portal to your CRM. We build custom software, mobile apps and integrations around those requirements. Where a process involves reading documents or interpreting a request, we can use AI and machine learning with a person reviewing uncertain results.</p>
      <h2>A nearshore partner from design to support</h2>
      <p>Our small team keeps communication direct and pricing competitive. We scope changes with your users, deliver in short iterations and test against the process you need to run. You can bring us an existing system for an upgrade, a data migration, or a stalled project that needs a recovery plan.</p>
      <p>After launch, we provide managed support, investigate failures and adapt the solution as your business changes.</p>
      <Link className="btn primary" href="/contact">Discuss your project</Link>
    </div>
  </article>
}

export const metadata = staticMetadata('/about/')
