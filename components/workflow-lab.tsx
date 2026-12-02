'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Check, Play, RotateCcw } from 'lucide-react'
import { workflows } from '@/lib/content'

export function WorkflowLab() {
  const [selected, setSelected] = useState(0)
  const [completed, setCompleted] = useState(0)
  const flow = workflows[selected]
  const finished = completed === flow.steps.length

  return <section id="workflow-lab" className="lab">
    <div className="wrap labgrid">
      <div><div className="eyebrow">WORKFLOW LAB</div><h2>See the work<br/><em>in motion.</em></h2>
        <p className="lead">Pick a team and step through a sample workflow built around its everyday work.</p>
        <div className="teams" aria-label="Choose a team">{workflows.map((item, index) =>
          <button key={item.team} aria-pressed={selected === index} onClick={() => {setSelected(index); setCompleted(0)}}>{item.team}</button>)}</div>
      </div>
      <div className="console"><div className="consolehead"><strong>{flow.title}</strong><small>Simulation</small></div>
        <ol>{flow.steps.map((step, index) => <li key={step} className={index < completed ? 'complete' : ''}>
          <span>{index < completed ? <Check size={16} aria-label="Complete"/> : index + 1}</span>{step}</li>)}</ol>
        <p role="status">{completed} of {flow.steps.length} steps complete</p>
        <div className="actions"><button className="btn primary" onClick={() => setCompleted(finished ? 0 : completed + 1)}>{finished ? <RotateCcw size={16}/> : <Play size={16}/>} {finished ? 'Reset' : 'Run next step'}</button>
          <Link className="btn secondary" href={'/contact/?team=' + encodeURIComponent(flow.team)}>Build a project brief</Link></div>
      </div>
    </div>
  </section>
}
