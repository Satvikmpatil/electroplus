import { useMemo, useState } from 'react'
import { Download, ExternalLink, FileText, Search } from 'lucide-react'
import data from '../data/catalogues.json'

const mb = (b) => `${(b / 1048576).toFixed(1)} MB`

export default function Catalogues() {
  const [brand, setBrand] = useState('All')
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')

  const brands = data.brands
  const categories = useMemo(
    () => ['All', ...new Set(brands.flatMap((b) => b.catalogues.map((c) => c.category)))].sort((a, b) => (a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b))),
    [brands],
  )

  const groups = brands
    .filter((b) => brand === 'All' || b.brand === brand)
    .map((b) => ({
      brand: b.brand,
      items: b.catalogues.filter(
        (c) => (cat === 'All' || c.category === cat) && (!q.trim() || `${c.name} ${c.category} ${b.brand}`.toLowerCase().includes(q.trim().toLowerCase())),
      ),
    }))
    .filter((g) => g.items.length)

  const total = groups.reduce((n, g) => n + g.items.length, 0)
  const pill = (on) => `chip whitespace-nowrap ${on ? '!bg-navy !text-white' : ''}`

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8">
      <h1 className="font-display text-3xl font-extrabold text-navy">Catalogues &amp; Price Lists</h1>
      <p className="mt-1 text-sm text-slate-500">
        {data.totalCatalogues} brand catalogues. Browse products, then add what you need to a bulk quote.
      </p>

      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative md:w-72">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input !pl-9" placeholder="Search catalogues" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input md:w-56" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
          {categories.map((c) => <option key={c} value={c}>{c === 'All' ? 'All categories' : c}</option>)}
        </select>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {['All', ...brands.map((b) => b.brand)].map((b) => (
          <button key={b} onClick={() => setBrand(b)} className={pill(brand === b)}>{b === 'Unsorted' ? 'Other brands' : b}</button>
        ))}
      </div>

      {total === 0 && <p className="mt-10 text-center text-slate-500">No catalogues match your filters.</p>}

      {groups.map((g) => (
        <section key={g.brand} className="mt-8">
          <h2 className="mb-3 font-display text-xl font-bold text-navy">
            {g.brand === 'Unsorted' ? 'Other brands' : g.brand} <span className="text-sm font-normal text-slate-400">({g.items.length})</span>
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((c) => (
              <div key={c.driveFileId} className="card flex min-w-0 flex-col p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy"><FileText size={20} /></span>
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug text-slate-800 break-words">{c.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{c.category} · PDF · {mb(c.sizeBytes)}</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a href={c.viewUrl} target="_blank" rel="noreferrer" className="btn btn-navy flex-1 !py-2 text-sm"><ExternalLink size={14} /> View</a>
                  <a href={c.downloadUrl} target="_blank" rel="noreferrer" className="btn btn-outline flex-1 !py-2 text-sm"><Download size={14} /> Download</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
