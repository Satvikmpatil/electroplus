import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2">
      <span className={`grid h-10 w-10 place-items-center rounded-xl text-brand ${light ? 'bg-white' : 'bg-navy'}`}>
        <Zap size={22} fill="currentColor" />
      </span>
      <span className={`font-display text-2xl font-extrabold ${light ? 'text-white' : 'text-navy'}`}>
        Electro<span className="text-brand">Plus</span>
      </span>
    </Link>
  )
}
