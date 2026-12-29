import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from './ProductCard'

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 pb-12">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">Best Deals vs Retail</h2>
          <p className="text-sm text-slate-500">Wholesale prices, delivered to your city</p>
        </div>
        <Link to="/products" className="text-sm font-semibold text-navy hover:text-brand">Browse all deals</Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 4, 8, 11].map((id) => <ProductCard key={id} p={products.find((p) => p.id === id)} />)}
      </div>
    </section>
  )
}
