import { staticMetadata } from '@/lib/seo'
import {Calculator,Demo} from '@/components/demo';export default function Page(){return <section className="section wrap inner"><div className="eyebrow">INTERACTIVE TOOLS</div><h1>Explore the possibilities.</h1><h2>Automation ROI calculator</h2><Calculator/><h2>Lead qualification workflow</h2><div className="demo-width"><Demo/></div></section>}

export const metadata = staticMetadata('/tools/')
