import { Star, BadgeCheck, Quote } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

// Sample feedback for layout only. Replace with real customer reviews before launch.
const reviews = [
  {
    name: 'Rajesh Kulkarni',
    role: 'Homeowner',
    city: 'Hubballi, Karnataka',
    text: 'Saved ₹18,400 on Havells MCBs and Polycab wires for my 3BHK build in Hubballi. Every coil had genuine QR verification.',
    rating: 5,
  },
  {
    name: 'Imran Shaikh',
    role: 'Electrical Contractor',
    city: 'Vijayapura, Karnataka',
    text: 'Bulk quote slabs let our contracting team order Schneider panels directly from distributors without travelling to Bengaluru.',
    rating: 5,
  },
  {
    name: 'Suresh Patil',
    role: 'Verified Electrician',
    city: 'Kalaburagi, Karnataka',
    text: 'Joining the SocketKart Electrician Network doubled my weekly installation jobs in Kalaburagi with transparent payouts.',
    rating: 5,
  },
]

const initials = (n) => n.split(' ').map((w) => w[0]).join('')

export default function Testimonials() {
  const { t } = useLang()
  return (
    <section className="bg-navy-50">
      <div className="mx-auto max-w-[1280px] px-4 py-12">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold text-navy">{t('Trusted Across North Karnataka')}</h2>
          <p className="mt-1 flex items-center justify-center gap-2 text-sm text-slate-600">
            <span className="flex text-brand">{[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</span>
            <b className="text-navy">4.8 / 5</b> {t('from customer feedback')}
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="relative flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <Quote className="absolute right-5 top-5 text-navy-100" size={36} />
              <div className="flex text-brand">{[...Array(r.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
              <blockquote className="mt-3 flex-1 text-slate-700">“{t(r.text)}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy font-display font-bold text-white">{initials(r.name)}</span>
                <div>
                  <p className="flex items-center gap-1 font-display font-bold text-navy">{r.name} <BadgeCheck size={16} className="text-success" /></p>
                  <p className="text-xs text-slate-500">{t(r.role)} · {t(r.city)}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
