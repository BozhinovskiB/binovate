import { staticMetadata } from '@/lib/seo'
import {Portfolio} from '@/components/portfolio'
export default function Customers() {
  return <section className="section wrap inner"><div className="eyebrow">CUSTOMER PORTFOLIO</div>
    <h1>Project <em>portfolio.</em></h1><p className="lead">Explore four Dynamics 365 and Power Platform implementations across investment management, banking and public health, alongside a SharePoint staff training sample.</p>
    <Portfolio/></section>
}

export const metadata = staticMetadata('/customers/')
