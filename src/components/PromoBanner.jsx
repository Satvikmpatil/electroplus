import { Link } from 'react-router-dom'
import { Package, ArrowRight } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

export default function PromoBanner() {
  const { t } = useLang()
  return (
    <section className="mx-auto max-w-[1280px] px-4 pb-12">
      <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-gradient-to-r from-navy to-navy-700 p-8 text-white md:flex-row md:items-center md:p-10">
        <div>
          <span className="chip bg-brand text-white"><Package size={14} /> {t('Contractors & Builders')}</span>
          <h2 className="mt-3 font-display text-2xl font-extrabold md:text-3xl">{t('Buying in bulk? Unlock wholesale slab pricing.')}</h2>
          <p className="mt-1 text-blue-100">{t('Quantity-based discounts, GST invoicing and direct wholesaler dispatch. Quote in {hours} hours.')}</p>
        </div>
        <Link to="/bulk-quote" className="btn-primary shrink-0 px-7 py-3">{t('Get a Bulk Quote')} <ArrowRight size={18} /></Link>
      </div>
    </section>
  )
}
