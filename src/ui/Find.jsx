import React from 'react'
import { readData, telSanitize, computeUrl } from './data'

export default function Find(){
  const [q, setQ] = React.useState('')
  const [sort, setSort] = React.useState('name-asc')
  const [items, setItems] = React.useState(() => readData())

  React.useEffect(() => {
    const apply = () => {
      const list = readData().filter(m => (`${m.name||''} ${m.area||''} ${m.subdomain||''}`).toLowerCase().includes(q.toLowerCase()))
      list.sort((a,b)=>{
        const va = (sort === 'name-asc' ? (a.name||'') : (a.area||a.subdomain||'')).toLowerCase()
        const vb = (sort === 'name-asc' ? (b.name||'') : (b.area||b.subdomain||'')).toLowerCase()
        if (va < vb) return -1; if (va > vb) return 1; return 0
      })
      setItems(list)
    }
    apply()
  }, [q, sort])

  return (
    <section className="container">
      <div className="text-center mt-10 mb-4">
        <h2 className="text-3xl font-bold mb-1">Find a Mechanic</h2>
        <p className="text-slate-600">Tap to call or open their city page.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name or area…" /></div>
        <select value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="name-asc">Name A–Z</option>
          <option value="area-asc">Area A–Z</option>
        </select>
        <a className="btn btn-outline" href="#manage">Admin</a>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {items.length === 0 && <div className="card text-center col-span-full">No mechanics found.</div>}
        {items.map((m, i) => {
          const tel = telSanitize(m.phone)
          const url = computeUrl(m)
          return (
            <div className="card" key={i}>
              <div className="grid gap-2">
                <div>
                  <div className="font-extrabold">{m.name || 'Unnamed Mechanic'}</div>
                  <div className="text-slate-600 text-sm">{m.area || (m.subdomain||'')}</div>
                </div>
                <div className="flex gap-2">
                  <a className="btn btn-primary" href={tel ? `tel:${tel}` : '#'}>Call</a>
                  <a className="btn btn-outline" href={url && url !== '#' ? url : '#'} target="_blank" rel="noopener">Open Page</a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
