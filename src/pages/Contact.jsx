import { useState } from 'react'
import { services, contact } from '../data/site.js'

const empty = { name: '', company: '', email: '', phone: '', service: '', details: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const validate = () => {
    const err = {}
    if (form.name.trim().length < 2) err.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) err.email = 'Please add a valid email address.'
    if (form.details.trim().length < 12) err.details = 'A sentence about the project helps us reply properly.'
    return err
  }

  const submit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length) { setStatus(null); return }
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company || '—'}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || '—'}`,
      `Service: ${form.service || '—'}`,
      '',
      form.details
    ].join('\n')
    const href = `mailto:${contact.email}?subject=${encodeURIComponent('Project inquiry — ' + (form.company || form.name))}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setStatus({
      ok: true,
      text: `Your email client should open with the message ready to send to ${contact.email}. Nothing has been submitted from this page — this concept has no form server, so the message only goes when you send it yourself.`
    })
  }

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" />Contact</p>
          <h1>Start a project.</h1>
          <p className="lede">
            Tell us what you are launching, where it has to happen and when. The published inquiry address is{' '}
            <a href={`mailto:${contact.email}`} style={{ color: 'var(--cyan)' }}>{contact.email}</a>.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap two-col">
          <form className="form" onSubmit={submit} noValidate>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Name *</label>
                <input id="name" value={form.name} onChange={set('name')} autoComplete="name" />
                {errors.name && <span className="err">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="company">Company</label>
                <input id="company" value={form.company} onChange={set('company')} autoComplete="organization" />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="email">Email *</label>
                <input id="email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
                {errors.email && <span className="err">{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="service">Service required</label>
              <select id="service" value={form.service} onChange={set('service')}>
                <option value="">Select a service</option>
                {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="details">Project details *</label>
              <textarea id="details" value={form.details} onChange={set('details')} />
              {errors.details && <span className="err">{errors.details}</span>}
            </div>
            <div>
              <button className="btn btn-primary" type="submit">Send inquiry</button>
            </div>
            {status && <div className="form-status">{status.text}</div>}
            <p className="form-note">
              This form validates on the page and then hands the message to your own email client. It is not connected to
              a server, and it will never claim to have sent something it did not send.
            </p>
          </form>
          <div>
            <p className="eyebrow"><span className="dot" />Published contact details</p>
            <div className="office-list" style={{ marginTop: 16 }}>
              <div className="office-row"><span className="city">Email</span><span className="role">{contact.email}</span><span className="tme" /></div>
              {contact.phones.map((p) => (
                <div className="office-row" key={p.href}>
                  <span className="city">{p.label}</span>
                  <span className="role"><a href={`tel:${p.href}`}>{p.value}</a></span>
                  <span className="tme" />
                </div>
              ))}
            </div>
            <p className="form-note" style={{ marginTop: 22 }}>
              Offices: Cairo, Riyadh, Dubai, Istanbul and London.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
