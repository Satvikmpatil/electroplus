import { Link } from 'react-router-dom'
import { ShoppingCart, ClipboardList } from 'lucide-react'
import Logo from './Logo'
import SearchBox from './SearchBox'
import LanguageToggle from './LanguageToggle'
import DesktopNav, { MobileMenu } from './NavMenu'
import { useCart } from '../context/CartContext'
import { useLang } from '../i18n/LanguageContext'

export default function Navbar() {
  const { count } = useCart()
  const { t } = useLang()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-2 gap-y-2 px-3 py-2.5 sm:px-4 md:flex-nowrap md:gap-5 md:py-3">
        <MobileMenu />
        <Logo />
        <div className="ml-auto md:hidden" />
        <SearchBox />
        <LanguageToggle />
        <Link to="/bulk-quote" className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-600 lg:flex">
          <ClipboardList size={18} /> {t('Get bulk quote')}
        </Link>
        <Link to="/cart" aria-label={t('Cart')} className="flex items-center gap-2 rounded-lg bg-navy px-3 py-2 font-semibold text-white hover:bg-navy-700 sm:px-4">
          <ShoppingCart size={18} /> <span className="hidden sm:inline">{t('Cart')}</span>
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold">{count}</span>
        </Link>
      </div>
      <DesktopNav />
    </header>
  )
}
