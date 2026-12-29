import { Search, ShoppingBag, PackageCheck, Home } from 'lucide-react'

const steps = [
  { icon: Search, title: 'Browse', desc: 'Compare wholesale prices vs retail MRP by brand and city.', tone: 'bg-navy-100 text-navy' },
  { icon: ShoppingBag, title: 'Order', desc: 'Pay via UPI, Card, COD or Business Credit with a GST invoice.', tone: 'bg-navy-100 text-navy' },
  { icon: PackageCheck, title: 'Wholesaler Ships', desc: 'Verified distributor packs sealed, genuine products and dispatches directly.', tone: 'bg-brand-50 text-brand-dark' },
  { icon: Home, title: 'Delivered to Your Door', desc: 'Track live dispatch right to your home or site across North Karnataka.', tone: 'bg-success-container text-success' },
]

export default function HowItWorks() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12">
        <h2 className="text-center font-display text-2xl font-extrabold text-navy">How ElectroPlus Works</h2>
        <p className="mt-1 text-center text-sm text-slate-500">From wholesaler to your door in four simple steps</p>
        <div className="relative mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-[3.25rem] hidden border-t-2 border-dashed border-slate-300 lg:block" />
          {steps.map(({ icon: Icon, title, desc, tone }, i) => (
            <div key={title} className="relative rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
              <span className="absolute -top-3 left-1/2 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
              <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${tone}`}><Icon size={28} /></span>
              <h3 className="mt-4 font-display text-lg font-bold text-navy">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
