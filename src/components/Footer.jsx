import { Link } from 'react-router-dom'
import { Phone, Mail, MessageCircle, MapPin, Clock, ShieldCheck, FileText, Headphones } from 'lucide-react'
import Logo from './Logo'
import { PHONES, formatPhone, whatsappLink } from '../data/bulk'
import { useLang } from '../i18n/LanguageContext'

const shop = [
  ['Home', '/products?category=home'],
  ['Industry', '/products?category=industry'],
  ['Construction & Commercial', '/products?category=construction'],
  ['Agriculture', '/products?category=agriculture'],
  ['Bulk Orders', '/bulk-quote'],
  ['Catalogues & Price Lists', '/catalogues'],
]
const company = [
  ['Sell as Wholesaler', '/join'],
  ['Electrician Network', '/join'],
  ['About SocketKart', '/about'],
  ['Contact Us', '/contact'],
  ['Warranty Claims', '/warranty'],
]
const cities = ['Hubballi', 'Dharwad', 'Belagavi', 'Vijayapura', 'Kalaburagi', 'Ballari', 'Bidar', 'Raichur', 'Bagalkot']
const social = ['YouTube', 'LinkedIn', 'Instagram']

const heading = 'mb-3 font-display text-base font-bold text-white'
const link = 'text-sm text-blue-100 hover:text-brand-light'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-brand-navy text-blue-100">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-4 text-sm">{t('Shop • Plan • Install • Maintain.')}</p>
          <p className="mt-2 max-w-xs text-sm">{t('Genuine wholesale electricals, delivered straight from verified wholesalers to North Karnataka.')}</p>
          <a
            href={whatsappLink(t('Hi SocketKart, I need a quotation for electrical items.'))}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
          >
            <MessageCircle size={16} /> {t('WhatsApp Support (24/7)')}
          </a>
        </div>

        <div>
          <h3 className={heading}>{t('Marketplace')}</h3>
          <ul className="space-y-2">{shop.map(([n, to]) => <li key={n}><Link to={to} className={link}>{t(n)}</Link></li>)}</ul>
        </div>

        <div>
          <h3 className={heading}>{t('Portals & Company')}</h3>
          <ul className="space-y-2">{company.map(([n, to]) => <li key={n}><Link to={to} className={link}>{t(n)}</Link></li>)}</ul>
        </div>

        <div>
          <h3 className={heading}>{t('Connect')}</h3>
          <ul className="space-y-3 text-sm">
            {PHONES.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Phone size={16} className="text-brand-light" />
                <a href={`tel:+91${p}`} className="hover:text-brand-light">+91 {formatPhone(p)}</a>
                <a href={`https://wa.me/91${p}`} target="_blank" rel="noreferrer" className="text-xs font-semibold text-green-400 hover:underline">WhatsApp</a>
              </li>
            ))}
            <li className="flex items-center gap-2"><Mail size={16} className="text-brand-light" /> <a href="mailto:socketkart@gmail.com" className="hover:text-brand-light">socketkart@gmail.com</a></li>
            <li className="flex items-center gap-2"><Clock size={16} className="text-brand-light" /> {t('Support 24/7, Orders 8 AM to 9 PM')}</li>
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand-light" /> {t('Hubballi, Karnataka')}</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            {social.map((s) => (
              <a key={s} href="#" className="rounded-md border border-white/30 px-3 py-1 text-xs font-semibold text-white hover:border-brand-light hover:text-brand-light">{s}</a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-4 py-5">
          <p className="text-xs text-blue-200">
            <b className="text-white">{t('Serving North Karnataka:')}</b> {cities.map((c) => t(c)).join(' • ')} {t('and more')}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-4 py-4 text-xs sm:flex-row">
          <p>{t('© {year} SocketKart. All rights reserved.')}</p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-brand-light" /> {t('100% Genuine Products')}</span>
            <span className="flex items-center gap-1"><FileText size={14} className="text-brand-light" /> {t('GST Invoices')}</span>
            <span className="flex items-center gap-1"><Headphones size={14} className="text-brand-light" /> {t('24/7 Support')}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
