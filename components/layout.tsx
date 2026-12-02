'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import {services} from '@/lib/content';
export function Brand({footer = false}:{footer?:boolean}) {
  return <Link className="brand" href="/" aria-label="Binovate home"><img src={footer ? '/brand/binovate-white.svg' : '/brand/binovate.svg'} alt="Binovate"/></Link>
}
export function Header(){const [open,setOpen]=useState(false);const [drop,setDrop]=useState(false);const dropdown = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!drop) return
    function dismiss(event: Event) {
      if (event.target instanceof Node && !dropdown.current?.contains(event.target)) setDrop(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [drop])
  function closeMenus() {setDrop(false); setOpen(false)}
  return <header className="header" onClick={event => {if (event.target instanceof Element && event.target.closest('a')) closeMenus()}}><a className="skip" href="#main">Skip to content</a><div className="nav wrap"><Brand/><button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>{setOpen(!open);setDrop(false)}}>{open?<X/>:<Menu/>}</button><nav className={open?'navlinks open':'navlinks'} aria-label="Main navigation"><div className="dropdown" ref={dropdown} onKeyDown={e=>{if(e.key==='Escape'){setDrop(false);trigger.current?.focus()}}}><button ref={trigger} aria-expanded={drop} onClick={()=>setDrop(!drop)}>Services <ChevronDown size={14}/></button>{drop&&<div className="mega">{services.map(s=><Link key={s.slug} href={'/services/'+s.slug} onClick={()=>{setDrop(false);setOpen(false)}}><strong>{s.name}</strong><small>{s.description}</small></Link>)}</div>}</div>{[['Solutions','/solutions'],['Portfolio','/customers'],['Pricing','/pricing'],['Tools','/tools'],['About','/about']].map(([name,url])=><Link key={url} href={url} onClick={()=>setOpen(false)}>{name}</Link>)}</nav><Link className="btn primary navcta" href="/contact">Let's talk <ArrowUpRight size={16}/></Link></div></header>}
export function Footer(){return <footer className="footer"><div className="wrap footergrid"><div><Brand footer/><p>Technology that moves business forward.</p></div><div><h4>Expertise</h4>{services.map(s=><Link key={s.slug} href={'/services/'+s.slug}>{s.name}</Link>)}</div><div><h4>Explore</h4><Link href="/customers">Portfolio</Link><Link href="/pricing">Pricing</Link><Link href="/tools">Tools</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div></div><div className="wrap footnote">© {new Date().getFullYear()} Binovate. All rights reserved.</div></footer>}
