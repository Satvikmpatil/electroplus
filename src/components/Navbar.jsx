import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingCart, User, LogOut } from 'lucide-react'
import Logo from './Logo'
import DesktopNav, { MobileMenu } from './NavMenu'
import LocationPicker from './LocationPicker'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { count } = useCart()
  const { user, signOut } = useAuth()
  const nav = useNavigate()
  const [q, setQ] = useState('')

  const submit = (e) => {
    e.preventDefault()
    nav(`/products?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-2 gap-y-2 px-3 py-2.5 sm:px-4 md:flex-nowrap md:gap-5 md:py-3">
        <MobileMenu />
        <Logo />
        <div className="hidden md:block"><LocationPicker /></div>
        <div className="ml-auto md:hidden" />
        <form onSubmit={submit} className="relative order-last w-full md:order-none md:w-auto md:flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search switches, MCBs, wires..."
            className="input rounded-r-none pl-10 pr-24"
          />
          <button className="absolute right-0 top-0 h-full rounded-r-lg bg-navy px-4 font-semibold text-white sm:px-5">Search</button>
        </form>
        {user ? (
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-lg bg-navy-50 px-3 py-2 text-sm font-semibold text-navy sm:flex">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-xs text-white">{user.name[0]?.toUpperCase()}</span>
              {user.name.split(' ')[0]}
            </span>
            <Link to="/quotes" className="hidden rounded-lg px-2 py-2 text-sm font-semibold text-navy hover:text-brand md:block">My Quotes</Link>
            <button onClick={signOut} aria-label="Log out" className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-navy hover:bg-navy-50">
              <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <Link to="/login" className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-navy hover:bg-navy-50">
            <User size={16} /> <span className="hidden sm:inline">Login</span>
          </Link>
        )}
        <Link to="/cart" aria-label="Cart" className="flex items-center gap-2 rounded-lg bg-navy px-3 py-2 font-semibold text-white hover:bg-navy-700 sm:px-4">
          <ShoppingCart size={18} /> <span className="hidden sm:inline">Cart</span>
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold">{count}</span>
        </Link>
      </div>
      <DesktopNav />
      <div className="border-t border-slate-100 px-4 py-2 md:hidden"><LocationPicker /></div>
    </header>
  )
}
