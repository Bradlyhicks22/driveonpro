import React from 'react'

const WEB_APP_URL = "PASTE_APPS_SCRIPT_WEB_APP_URL_HERE" // Apps Script Web App URL
const TOKEN = "Flaviowrotethis22" // shared secret

export default function Request(){
  const [sent, setSent] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  async function onSubmit(e){
    e.preventDefault()
    if (!WEB_APP_URL.includes('http')){ alert('Set WEB_APP_URL in src/ui/Request.jsx'); return }
    const fd = new FormData(e.currentTarget)
    fd.append('mode','quote')
    fd.append('token', TOKEN)
    setLoading(true)
    try{
      await fetch(WEB_APP_URL, { method: 'POST', body: fd })
      setSent(true)
      e.currentTarget.reset()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }catch(err){
      alert('Failed to send. You can email hello@driveonpro.com directly.')
    }finally{
      setLoading(false)
    }
  }
  return (
    <section className="container py-10">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold mb-1">Request a Quote</h1>
        <p className="text-slate-600">Tell us about your vehicle and the issue. We’ll reply quickly.</p>
      </div>

      {sent && (
        <div className="card mb-6">
          <h3 className="text-xl font-semibold">Thanks! We received your request.</h3>
          <p className="text-slate-600">We’ll get back to you shortly.</p>
        </div>
      )}

      <form onSubmit={onSubmit} className="card grid gap-3">
        <div className="grid md:grid-cols-2 gap-3">
          <label><span className="text-slate-600">Full Name *</span><input name="name" required /></label>
          <label><span className="text-slate-600">Phone *</span><input name="phone" type="tel" required placeholder="(405) 555-0100" /></label>
          <label><span className="text-slate-600">Email</span><input name="email" type="email" placeholder="you@email.com" /></label>
          <label><span className="text-slate-600">City / ZIP *</span><input name="location" required placeholder="Oklahoma City / 73102" /></label>
          <label><span className="text-slate-600">Vehicle Year *</span><input name="year" required placeholder="2018" /></label>
          <label><span className="text-slate-600">Make *</span><input name="make" required placeholder="Toyota" /></label>
          <label><span className="text-slate-600">Model *</span><input name="model" required placeholder="Camry" /></label>
          <label><span className="text-slate-600">VIN (optional)</span><input name="vin" placeholder="Last 8 is fine" /></label>
        </div>
        <label><span className="text-slate-600">Describe the issue *</span><textarea name="issue" required placeholder="What’s going on? Any warning lights, noises, leaks, recent work?"></textarea></label>
        <div className="grid md:grid-cols-2 gap-3">
          <label><span className="text-slate-600">Preferred Date</span><input name="date" placeholder="e.g., Tomorrow AM" /></label>
          <label><span className="text-slate-600">Preferred Contact</span>
            <select name="contact"><option>Phone</option><option>Text</option><option>Email</option></select>
          </label>
        </div>
        <div className="flex justify-end gap-2">
          <a className="btn btn-outline" href="#home">Cancel</a>
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Sending…' : 'Submit Request'}</button>
        </div>
        <p className="text-slate-600">This sends securely to <strong>hello@driveonpro.com</strong>.</p>
      </form>
    </section>
  )
}
