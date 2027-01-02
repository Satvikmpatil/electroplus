import { getProductByCode } from './products'

// Demo quotation for 3 fans, 3 regulators, 10 bulbs and a wire, priced from the catalogue. Total: ₹10,000.
const LINES = [
  ['FRCVY1SWHT48', 3],        // Havells 1200 mm Vaayu fan, white
  ['10GM1029XRGABFT', 3],     // GM electronic 4-step fan regulator, snow white
  ['LRLDBCEAML8R012', 10],    // Havells Spark LED 12 W B22 bulb
  ['WR 7033', 1],             // GM FR 2.5 sq mm wire, 45 m coil
]

export const DEMO_REF = 'BQ-DEMO10K'

export function buildDemoQuote() {
  const items = LINES.map(([code, qty]) => {
    const p = getProductByCode(code)
    return p && { id: p.id, name: p.name, brand: p.brand, qty, listPrice: p.price }
  }).filter(Boolean)
  const lines = items.map((it) => ({ ...it, quotePrice: it.listPrice }))
  const now = Date.now()
  return {
    ref: DEMO_REF,
    name: 'Demo customer',
    city: 'Hubballi 580020',
    items,
    files: [],
    status: 'quoted',
    createdAt: new Date(now - 3600 * 1000).toISOString(),
    quote: {
      lines,
      subtotal: lines.reduce((s, l) => s + l.quotePrice * l.qty, 0),
      delivery: 0,
      validUntil: new Date(now + 48 * 3600 * 1000).toISOString(),
    },
  }
}
