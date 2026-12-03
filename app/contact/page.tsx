'use client'
import { Suspense, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { workflows, engagements } from '@/lib/content'

const recipient = 'bozhinovskib@binovate.mk'

function BriefForm() {
  const query = useSearchParams()
  const engagement = engagements.find(item => item.name === query.get('engagement'))
  const initial = workflows.find(item => item.team === query.get('team'))?.team ?? ''
  const [draft, setDraft] = useState('')

  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const pending = useRef(false)

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current || accepted) return
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    pending.current = true
    setSending(true)
    setStatus('Sending your inquiry…')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 20000)
    try {
      const response = await fetch('https://formsubmit.co/ajax/' + recipient, {
        method: 'POST',
        headers: {'Content-Type':'application/json', Accept:'application/json'},
        body: JSON.stringify(fields),
        signal: controller.signal,
      })
      const result = await response.json()
      if (/activat|confirm your email/i.test(String(result?.message))) {
        setStatus('The contact mailbox needs activation. Please use the email link above to contact Binovate directly.')
      } else if (response.ok && (result?.success === true || result?.success === 'true')) {
        setAccepted(true)
        setStatus('Your inquiry was accepted for delivery. Thank you.')
      } else {
        setStatus('The email service declined the inquiry. Your details are still here. Use the email link above or try again.')
      }
    } catch {
      setStatus('We could not confirm submission. Your details are still here. You can contact Binovate using the email link above.')
    } finally {
      window.clearTimeout(timeout)
      pending.current = false
      setSending(false)
    }
  }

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

  return <><form className="contactform" action={'https://formsubmit.co/' + recipient} method="post" onSubmit={sendInquiry}
    onInvalid={event => {
      const form = event.currentTarget
      const first = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[required]')).find(field => !field.validity.valid)
      setStatus('Check the ' + (first?.labels?.[0]?.firstChild?.textContent || 'required') + ' field.')
    }}
    onChange={() => {setDraft(''); setStatus(''); setAccepted(false)}}>
    <fieldset disabled={sending} className="inquiry-fields">
    <input type="hidden" name="_subject" value="New Binovate project inquiry"/>
    {engagement && <label>Engagement<input name="Engagement" value={engagement.name} readOnly/></label>}
    <label>Team<select name="Team" defaultValue={initial} required><option disabled value="">Choose a team</option>{[...workflows.map(w => w.team),'Other'].map(team => <option key={team}>{team}</option>)}</select></label>
    <label>Name<input name="Name" autoComplete="name" required/></label>
    <label>Work email<input name="email" type="email" autoComplete="email" required/></label>
    <label>Current workflow and desired outcome<textarea name="Project" rows={5} required/></label>
    <button className="btn primary" type="submit" disabled={sending || accepted}>{sending ? 'Sending…' : accepted ? 'Inquiry submitted' : 'Send inquiry'}</button>
    <div role="status" aria-live="polite">{status}</div>
    <button className="btn secondary" type="button" onClick={event => generate(event.currentTarget.form)}>Generate local brief</button></fieldset></form>
    {draft && <div className="brief" aria-live="polite"><h2>Your project brief</h2><pre>{draft}</pre><button onClick={download} className="btn secondary">Download brief</button></div>}</>
}

export default function Contact() {
  return <section className="section wrap inner"><div className="eyebrow">PROJECT INQUIRY</div><h1>Tell us about your project.</h1>
    <p className="lead">Send your project details to <a href={'mailto:' + recipient}>{recipient}</a> via FormSubmit. You can also generate a local brief for your records.</p>
    <Suspense><BriefForm/></Suspense></section>
}
