import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products, unitPrice } from '../data/products'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [toast, setToast] = useState(null)
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ep_cart')) || [] } catch { return [] }
  })
  useEffect(() => { localStorage.setItem('ep_cart', JSON.stringify(items)) }, [items])

  const add = (id, qty = 1) => {
    const name = products.find((p) => p.id === id)?.name
    setToast(`Added to cart: ${name}`)
    setTimeout(() => setToast(null), 2200)
    setItems((cur) => cur.some((i) => i.id === id)
      ? cur.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      : [...cur, { id, qty }])
  }
  const setQty = (id, qty) =>
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)))
  const remove = (id) => setItems((cur) => cur.filter((i) => i.id !== id))
  const clear = () => setItems([])

  const detailed = useMemo(
    () => items.map((i) => ({ ...i, product: products.find((p) => p.id === i.id) })).filter((i) => i.product),
    [items]
  )
  const count = detailed.reduce((s, i) => s + i.qty, 0)
  const total = detailed.reduce((s, i) => s + i.qty * unitPrice(i.product, i.qty), 0)
  const retailTotal = detailed.reduce((s, i) => s + i.qty * i.product.retail, 0)

  return (
    <CartContext.Provider value={{ items: detailed, add, setQty, remove, clear, count, total, retailTotal }}>
      {children}
      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-navy px-5 py-3 text-sm font-medium text-white shadow-lg">
          ✓ {toast}
        </div>
      )}
    </CartContext.Provider>
  )
}
export const useCart = () => useContext(CartContext)
