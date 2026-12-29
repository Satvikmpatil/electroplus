import { Link } from 'react-router-dom'
import { ArrowRight, Package, MapPin } from 'lucide-react'
import CategoryRow from '../components/CategoryRow'
import TrustStrip from '../components/TrustStrip'
import PromoBanner from '../components/PromoBanner'
import HowItWorks from '../components/HowItWorks'
import Testimonials from '../components/Testimonials'
import BrandRow from '../components/BrandRow'
import FeaturedProducts from '../components/FeaturedProducts'

export default function Home() {
  return (
    <>
    <section className="bg-brand-navy text-white">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
        <div>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-dark">
            <MapPin size={14} /> Now serving North Karnataka
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">
            Your Complete Electrical Partner, All in One Place
          </h1>
          <p className="mt-4 max-w-lg text-lg text-blue-100">
            Direct from verified wholesalers to North Karnataka. Genuine electricals at wholesale prices, delivered to your city.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="btn-primary px-7 py-3">
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link to="/bulk-quote" className="btn border border-white/50 px-7 py-3 text-white hover:bg-white/10">
              <Package size={18} /> Get a Bulk Order
            </Link>
          </div>
        </div>
        <img
          src="/images/hero.jpg"
          alt="Wholesale electrical warehouse with MCBs, copper wires and modular switches"
          className="h-[320px] w-full rounded-2xl border-4 border-white/20 object-cover shadow-2xl md:h-[380px]"
        />
      </div>
    </section>
    <CategoryRow />
    <TrustStrip />
    <div className="h-10" />
    <FeaturedProducts />
    <PromoBanner />
    <BrandRow />
    <HowItWorks />
    <Testimonials />
    </>
  )
}
