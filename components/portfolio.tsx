'use client'
import {useState} from 'react'
import Link from 'next/link'
import {cases} from '@/lib/content'

export function Portfolio() {
  const categories = ['All work', ...new Set(cases.map(item => item.category))]
  const [active, setActive] = useState(0)
  const projects = active === 0 ? cases : cases.filter(item => item.category === categories[active])
  return <div className="portfolio">
    <div className="teams" role="tablist" aria-label="Portfolio category">
      {categories.map((category, index) => <button key={category} role="tab" id={'industry-'+index}
        aria-selected={active === index} aria-controls="projects" tabIndex={active === index ? 0 : -1}
        onClick={() => setActive(index)} onKeyDown={event => {
          const next = {ArrowRight:(index+1)%categories.length, ArrowLeft:(index+categories.length-1)%categories.length, Home:0, End:categories.length-1}[event.key]
          if (next === undefined) return
          event.preventDefault()
          setActive(next)
          document.getElementById('industry-'+next)?.focus()
        }}>{category}</button>)}
    </div>
    <div id="projects" role="tabpanel" aria-labelledby={'industry-'+active} tabIndex={0}>
      <div className="cards">{projects.map(item => <article className="servicecard project" key={item.slug}>
        <small>{item.category}</small><h2>{item.name}</h2><p>{item.description}</p>
        <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        <Link className="cardlink" href={'/work/'+item.slug}>{item.category === 'Training samples' ? 'View training sample' : 'View case study'}</Link>
      </article>)}</div>
    </div>
  </div>
}
