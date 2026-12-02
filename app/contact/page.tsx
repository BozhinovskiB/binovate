'use client'
import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { workflows, engagements } from '@/lib/content'

const recipient = 'bozhinovskib@binovate.mk'
const formEndpoint = '0ca610dd1185e59e26f93f53d9f50dce'

function BriefForm() {
  const query = useSearchParams()
  const engagement = engagements.find(item => item.name === query.get('engagement'))
  const initial = workflows.find(item => item.team === query.get('team'))?.team ?? ''
  const [draft, setDraft] = useState('')

  function generate(form: HTMLFormElement | null) {
    if (!form || !form.reportValidity()) return
    const fields = new FormData(form)
    fields.delete('_subject')
    setDraft(Array.from(fields, ([key, value]) => key + ': ' + value).join('\n\n'))
  }

  function download() {
    const url = URL.createObjectURL(new Blob([draft], {type:'text/plain;charset=utf-8'}))
    const link = document.createElement('a')
    link.href = url
    link.download = 'binovate-project-brief.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

    return <><form className="contactform" action={'https://formsubmit.co/' + formEndpoint} method="post" onChange={() => setDraft('')}>
    <input type="hidden" name="_subject" value="New Binovate project inquiry"/>
    {engagement && <label>Engagement<input name="Engagement" value={engagement.name} readOnly/></label>}
    <label>Team<select name="Team" defaultValue={initial} required><option disabled value="">Choose a team</option>{[...workflows.map(w => w.team),'Other'].map(team => <option key={team}>{team}</option>)}</select></label>
    <label>Name<input name="Name" autoComplete="name" required/></label>
    <label>Work email<input name="email" type="email" autoComplete="email" required/></label>
    <label>Current workflow and desired outcome<textarea name="Project" rows={5} required/></label>
    <button className="btn primary" type="submit">Send inquiry</button>
    <button className="btn secondary" type="button" onClick={event => generate(event.currentTarget.form)}>Generate local brief</button></form>
    {draft && <div className="brief" aria-live="polite"><h2>Your project brief</h2><pre>{draft}</pre><button onClick={download} className="btn secondary">Download brief</button></div>}</>
}

export default function Contact() {
  return <section className="section wrap inner"><div className="eyebrow">PROJECT INQUIRY</div><h1>Tell us about your project.</h1>
    {/*<p className="lead">Send your project details to <a href={'mailto:' + recipient}>{recipient}</a> via FormSubmit. You can also generate a local brief for your records.</p>*/}
    <Suspense><BriefForm/></Suspense></section>
}
