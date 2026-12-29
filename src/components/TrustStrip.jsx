import { ShieldCheck, Warehouse, BadgePercent, Truck } from 'lucide-react'

const items = [
  { icon: ShieldCheck, title: 'Genuine Products', desc: '100% authentic with brand warranty' },
  { icon: Warehouse, title: 'Direct from Wholesalers', desc: 'No middlemen, no retailer markup' },
  { icon: BadgePercent, title: 'Best Prices', desc: 'Save 22% to 38% vs retail MRP' },
  { icon: Truck, title: 'Delivery to Your City', desc: 'Doorstep delivery across North Karnataka' },
]

export default function TrustStrip() {
  return (
    <section className="border-y border-slate-200 bg-navy-50">
      <div className="mx-auto grid max-w-[1280px] gap-4 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-100 text-navy"><Icon size={22} /></span>
            <div>
              <p className="font-display text-sm font-bold text-navy">{title}</p>
              <p className="text-xs text-slate-600">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
