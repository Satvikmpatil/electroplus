import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from './ProductCard'

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 pb-12">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">Popular Products</h2>
          <p className="text-sm text-slate-500">From our brand price lists, delivered to your city</p>
        </div>
        <Link to="/products" className="text-sm font-semibold text-navy hover:text-brand">Browse all products</Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {['GM', 'Havells', 'Schneider', 'Lisha'].map((b) => products.find((p) => p.brand === b && p.hasPhoto)).filter(Boolean).map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  )
}
