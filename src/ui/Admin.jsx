import React from 'react'
import { readData, writeData } from './data'

const PASS = "Flaviowrotethis22"

export default function Admin(){
  const [ok, setOk] = React.useState(() => localStorage.getItem('driveon_admin_ok') === 'true')
  const [q, setQ] = React.useState('')
  const [rows, setRows] = React.useState(() => readData())
  const [form, setForm] = React.useState({ idx: -1, name:'', area:'', phone:'', subdomain:'', page_url:'' })

  React.useEffect(()=> setRows(readData()), [])

  function login(p){
    if (p === PASS){ localStorage.setItem('driveon_admin_ok','true'); setOk(true) } else alert('Incorrect password')
  }
  function logout(){ localStorage.removeItem('driveon_admin_ok'); setOk(false) }

  function onSubmit(e){
    e.preventDefault()
    const { idx, ...item } = form
    if (!item.name || !item.area || !item.phone) return alert('Please fill Name, Area, Phone')
    const next = [...readData()]
    if (idx >= 0) next[idx] = item
    else next.push(item)
    writeData(next)
    setRows(next)
    setForm({ idx: -1, name:'', area:'', phone:'', subdomain:'', page_url:'' })
  }
  function edit(i){
    const r = readData()[i]
    setForm({ idx:i, ...r })
    window.scrollTo({ top: 0, behavior:'smooth' })
  }
  function del(i){
    if (!confirm('Delete this listing?')) return
    const next = [...readData()]
    next.splice(i,1)
    writeData(next); setRows(next)
  }

  function filtered(){
    const t = q.toLowerCase()
    return rows.filter(r => (`${r.name} ${r.area} ${r.subdomain}`).toLowerCase().includes(t))
  }

  function importJson(e){
    const f = e.target.files[0]; if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      try{
        const json = JSON.parse(reader.result)
        if (!Array.isArray(json)) throw new Error('Expected array')
        writeData(json); setRows(json); alert('Imported.')
      }catch(err){ alert('Import failed: ' + err.message) }
    }
    reader.readAsText(f)
    e.target.value = ""
  }
  function exportJson(){
    const blob = new Blob([JSON.stringify(readData(), null, 2)], {type:'application/json'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'mechanics.json'; a.click()
    URL.revokeObjectURL(url)
  }

  if (!ok){
    let p = ''
    return (
      <section className="container py-10">
        <div className="card">
          <h3 className="text-xl font-semibold mb-2">Admin Login</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <input type="password" placeholder="Enter password" onChange={e=>p=e.target.value} />
            <button className="btn btn-primary" onClick={()=>login(p)}>Login</button>
          </div>
          <p className="text-slate-600 mt-2">Hint: starts with “Flavio…”</p>
        </div>
      </section>
    )
  }

  return (
    <section className="container py-10">
      <div className="row mb-3">
        <h2 className="text-2xl font-bold">Admin Panel</h2>
        <button className="btn btn-outline" onClick={logout}>Logout</button>
      </div>

      <div className="card mb-4">
        <h3 className="text-xl font-semibold mb-2">Add / Edit Listing</h3>
        <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-3">
          <input type="hidden" value={form.idx} />
          <label><span className="text-slate-600">Name *</span><input value={form.name} onChange={e=>setForm(f=>({...f, name:e.target.value}))} required /></label>
          <label><span className="text-slate-600">Area *</span><input value={form.area} onChange={e=>setForm(f=>({...f, area:e.target.value}))} required /></label>
          <label><span className="text-slate-600">Phone *</span><input value={form.phone} onChange={e=>setForm(f=>({...f, phone:e.target.value}))} required placeholder="(405) 555-0100" /></label>
          <label><span className="text-slate-600">Subdomain</span><input value={form.subdomain} onChange={e=>setForm(f=>({...f, subdomain:e.target.value}))} placeholder="okc" /></label>
          <label className="md:col-span-2"><span className="text-slate-600">Page URL</span><input value={form.page_url} onChange={e=>setForm(f=>({...f, page_url:e.target.value}))} placeholder="https://okc.driveonpro.com" /></label>
          <div className="md:col-span-2 flex gap-2">
            <button className="btn btn-primary" type="submit">Save Listing</button>
            <button className="btn btn-outline" type="button" onClick={()=>setForm({ idx:-1,name:'',area:'',phone:'',subdomain:'',page_url:'' })}>Clear</button>
            <button className="btn btn-outline" type="button" onClick={exportJson}>Export JSON</button>
            <label className="btn btn-outline cursor-pointer">
              <input type="file" accept="application/json" className="hidden" onChange={importJson} />
              Import JSON
            </label>
          </div>
        </form>
      </div>

      <div className="card">
        <div className="row mb-3">
          <h3 className="text-xl font-semibold">Current Listings</h3>
          <input className="max-w-sm" placeholder="Search by name/area/subdomain…" value={q} onChange={e=>setQ(e.target.value)} />
        </div>

        <div className="grid gap-2">
          {filtered().map((m,i)=> (
            <div className="row border border-slate-200 rounded-xl p-3 bg-white" key={i}>
              <div>
                <div className="font-bold">{m.name}</div>
                <div className="text-slate-600 text-sm">{m.area} • {m.subdomain||''}</div>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-outline" onClick={()=>edit(i)}>Edit</button>
                <button className="btn btn-danger" onClick={()=>del(i)}>Delete</button>
              </div>
            </div>
          ))}
          {filtered().length === 0 && <div className="text-slate-600">No listings yet.</div>}
        </div>
      </div>
    </section>
  )
}
