import { Link } from 'react-router-dom'
import { ClipboardList, Store, FileCheck2, Truck } from 'lucide-react'
import { BULK_STEPS } from '../data/bulk'
import { useLang } from '../i18n/LanguageContext'

const ICONS = [ClipboardList, Store, FileCheck2, Truck]
const TONES = ['bg-brand-50 text-brand-dark', 'bg-navy-100 text-navy', 'bg-navy-100 text-navy', 'bg-success-container text-success']

export default function HowItWorks() {
  const { t } = useLang()
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12">
        <h2 className="text-center font-display text-2xl font-extrabold text-navy">{t('How bulk ordering works')}</h2>
        <p className="mt-1 text-center text-sm text-slate-500">{t('One list, one quotation, one delivery to your site')}</p>
        <ol className="relative mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[3.25rem] hidden border-t-2 border-dashed border-slate-300 lg:block" />
          {BULK_STEPS.map(([title, desc], i) => {
            const Icon = ICONS[i]
            return (
              <li key={title} className="relative rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <span className="absolute -top-3 left-1/2 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${TONES[i]}`}><Icon size={28} /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy">{t(title)}</h3>
                <p className="mt-1 text-sm text-slate-600">{t(desc)}</p>
              </li>
            )
          })}
        </ol>
        <div className="mt-8 text-center">
          <Link to="/bulk-quote" className="btn-primary px-7 py-3"><ClipboardList size={18} /> {t('Send your list')}</Link>
        </div>
      </div>
    </section>
  )
}
