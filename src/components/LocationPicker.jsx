import { useEffect, useRef, useState } from 'react'
import { MapPin, ChevronDown } from 'lucide-react'

const cities = [
  ['Hubballi', '580020'], ['Dharwad', '580001'], ['Belagavi', '590001'], ['Vijayapura', '586101'],
  ['Kalaburagi', '585101'], ['Ballari', '583101'], ['Bidar', '585401'], ['Raichur', '584101'],
  ['Gadag', '582101'], ['Bagalkot', '587101'], ['Koppal', '583231'], ['Haveri', '581110'],
]

const load = () => {
  try { return JSON.parse(localStorage.getItem('ep_location')) } catch { return null }
}

export default function LocationPicker() {
  const [loc, setLoc] = useState(load)
  const [open, setOpen] = useState(false)
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const save = (city, code) => {
    const next = { city, pin: code }
    setLoc(next)
    localStorage.setItem('ep_location', JSON.stringify(next))
    setOpen(false)
    setPin('')
    setError('')
  }
  const check = () => {
    if (!/^\d{6}$/.test(pin)) return setError('Enter a valid 6-digit pincode')
    const known = cities.find(([, p]) => p === pin)
    save(known ? known[0] : 'Pincode', pin)
  }

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-xl bg-navy-50 px-3 py-1.5 text-left">
        <MapPin size={18} className="text-brand" />
        <span className="leading-tight">
          <span className="block text-[11px] text-slate-500">Deliver to</span>
          <span className="block text-sm font-bold text-navy">{loc ? `${loc.city} ${loc.pin}` : 'Select location'}</span>
        </span>
        <ChevronDown size={16} className="text-navy" />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
          <h3 className="font-display text-lg font-extrabold text-navy">Check delivery to your city</h3>
          <p className="mt-1 text-sm text-slate-600">Enter your pincode to see what wholesalers can deliver to you.</p>
          <div className="mt-4 flex gap-2">
            <input
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
              onKeyDown={(e) => e.key === 'Enter' && check()}
              inputMode="numeric"
              placeholder="6-digit pincode"
              className="input"
            />
            <button onClick={check} className="btn bg-navy/50 px-5 text-white hover:bg-navy">Check</button>
          </div>
          {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
          <p className="mb-2 mt-4 text-sm font-semibold text-navy">Cities we serve in North Karnataka</p>
          <div className="flex flex-wrap gap-2">
            {cities.map(([c, p]) => (
              <button
                key={c}
                onClick={() => save(c, p)}
                className={`rounded-full border px-3 py-1 text-sm ${loc?.city === c ? 'border-navy bg-navy-100 font-semibold text-navy' : 'border-slate-300 text-slate-700 hover:border-navy'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
