import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Search, ClipboardList } from 'lucide-react'
import { categories, products } from '../data/products'

const DEBOUNCE_MS = 200
const MAX = 8
const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]))
const hasPhoto = (p) => p.hasPhoto !== false && p.image && !p.image.includes('no-photo')

// Waits until the customer stops typing before the value changes, so suggestions
// are not recalculated (and later, not fetched from the backend) on every key press.
function useDebounced(value, ms) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return v
}

// Every word must appear somewhere in the product; names that start with the
// search, then names that contain it, come first.
function suggest(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return { list: [], total: 0 }
  const hits = []
  for (const p of products) {
    const name = p.name.toLowerCase()
    const hay = `${name} ${p.brand} ${p.type || ''} ${p.code || ''} ${catName[p.category] || ''}`.toLowerCase()
    if (!words.every((w) => hay.includes(w))) continue
    const q = words.join(' ')
    const score = name.startsWith(q) ? 0 : name.includes(q) ? 1 : p.brand.toLowerCase().startsWith(words[0]) ? 2 : 3
    hits.push([score, p])
  }
  hits.sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name))
  return { list: hits.slice(0, MAX).map(([, p]) => p), total: hits.length }
}

export default function SearchBox() {
  const nav = useNavigate()
  const { pathname, search } = useLocation()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const box = useRef(null)
  const listId = useId()
  const term = useDebounced(q.trim(), DEBOUNCE_MS)
  const { list, total } = useMemo(() => suggest(term), [term])

  // A fresh result list starts with nothing highlighted.
  useEffect(() => setActive(-1), [term])
  // Leaving the page closes the list.
  useEffect(() => setOpen(false), [pathname, search])
  useEffect(() => {
    const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', away)
    return () => document.removeEventListener('mousedown', away)
  }, [])

  const seeAll = () => { setOpen(false); nav(`/products?q=${encodeURIComponent(q.trim())}`) }
  const choose = (p) => { setOpen(false); setQ(''); nav(`/product/${p.id}`) }

  const onKey = (e) => {
    if (e.key === 'Escape') { setOpen(false); return }
    if (!list.length) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((i) => (i + 1) % list.length) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => (i <= 0 ? list.length - 1 : i - 1)) }
  }
  const submit = (e) => {
    e.preventDefault()
    if (open && active >= 0 && list[active]) choose(list[active])
    else if (q.trim()) seeAll()
  }

  const show = open && term.length > 0 && term === q.trim()

  return (
    <div ref={box} className="relative order-last w-full md:order-none md:w-auto md:flex-1">
      <form onSubmit={submit} role="search">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          placeholder="Search switches, MCBs, wires..."
          aria-label="Search products"
          role="combobox"
          aria-expanded={show}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={show && active >= 0 ? `${listId}-${active}` : undefined}
          className="input rounded-r-none pl-10 pr-24"
        />
        <button className="absolute right-0 top-0 h-full rounded-r-lg bg-navy px-4 font-semibold text-white sm:px-5">Search</button>
      </form>

      {show && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          {list.length ? (
            <>
              <ul id={listId} role="listbox" aria-label="Suggestions" className="max-h-[min(28rem,65vh)] overflow-y-auto py-1">
                {list.map((p, i) => (
                  <li
                    key={p.id}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={i === active}
                    onMouseEnter={() => setActive(i)}
                    onMouseDown={(e) => { e.preventDefault(); choose(p) }}
                    className={`flex cursor-pointer items-center gap-3 px-4 py-2.5 ${i === active ? 'bg-navy-50' : ''}`}
                  >
                    <Search size={16} className="shrink-0 text-slate-400" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-navy">{p.name}</span>
                      <span className="block truncate text-xs text-slate-500">{p.type || catName[p.category]}</span>
                    </span>
                    {hasPhoto(p)
                      ? <img src={p.image} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded-lg border border-slate-100 bg-white object-contain" />
                      : <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-navy-50 font-display text-lg font-bold text-navy">{p.brand[0]}</span>}
                  </li>
                ))}
              </ul>
              <button type="button" onMouseDown={(e) => { e.preventDefault(); seeAll() }} className="block w-full border-t border-slate-100 px-4 py-2.5 text-left text-sm font-semibold text-navy hover:bg-navy-50">
                See all {total} {total === 1 ? 'result' : 'results'} for “{term}”
              </button>
            </>
          ) : (
            <div className="px-4 py-4 text-sm">
              <p className="font-semibold text-navy">No match for “{term}” on the site</p>
              <p className="mt-0.5 text-slate-600">We supply it anyway. Add it to your list and we will get it for you.</p>
              <Link to="/bulk-quote" className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-sm font-semibold text-white hover:bg-brand-600">
                <ClipboardList size={16} /> Send your list
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
