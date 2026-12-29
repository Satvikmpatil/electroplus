export const categories = [
  { id: 'home', name: 'Home' },
  { id: 'industry', name: 'Industry' },
  { id: 'construction', name: 'Construction & Commercial' },
  { id: 'agriculture', name: 'Agriculture' },
]

const img = (t) => `https://placehold.co/400x300/EEF3FC/0B2A6F?text=${encodeURIComponent(t)}`

export const products = [
  { id: 1, name: 'Modular Switch 6A (Pack of 10)', brand: 'Anchor', category: 'home', price: 640, retail: 890, stock: 120, rating: 4.5, moq: 1, slabs: [[10, 600], [50, 560]], specs: ['6A, 240V', 'Fire-retardant polycarbonate', 'Pack of 10'] },
  { id: 2, name: 'Modular Plate 8M White', brand: 'Havells', category: 'home', price: 210, retail: 320, stock: 80, rating: 4.4, moq: 1, slabs: [[20, 190], [100, 170]], specs: ['8 module', 'Premium white finish'] },
  { id: 3, name: 'Smart Wi-Fi Switch 4-Gang', brand: 'Syska', category: 'home', price: 1450, retail: 2100, stock: 35, rating: 4.2, moq: 1, slabs: [[10, 1350]], specs: ['Works with Alexa & Google', '4 gang, Wi-Fi'] },
  { id: 4, name: 'MCB 32A Double Pole', brand: 'Schneider', category: 'home', price: 520, retail: 740, stock: 60, rating: 4.7, moq: 1, slabs: [[10, 480], [50, 440]], specs: ['32A, DP', 'C-curve, 10kA'] },
  { id: 5, name: 'Distribution Board 8-Way', brand: 'Legrand', category: 'home', price: 2350, retail: 3200, stock: 18, rating: 4.6, moq: 1, slabs: [[5, 2200]], specs: ['8 way, double door', 'IP43'] },
  { id: 6, name: 'RCCB 40A 30mA', brand: 'Havells', category: 'home', price: 1380, retail: 1850, stock: 25, rating: 4.5, moq: 1, slabs: [[10, 1300]], specs: ['40A, 30mA', 'Earth leakage protection'] },
  { id: 7, name: 'Copper Wire 1.5 sq.mm (90m)', brand: 'Polycab', category: 'home', price: 1650, retail: 2150, stock: 200, rating: 4.8, moq: 1, slabs: [[10, 1560], [50, 1480]], specs: ['FR-PVC insulated', '90 meters coil', 'ISI marked'] },
  { id: 8, name: 'Copper Wire 2.5 sq.mm (90m)', brand: 'Finolex', category: 'home', price: 2650, retail: 3400, stock: 150, rating: 4.7, moq: 1, slabs: [[10, 2500], [50, 2380]], specs: ['FR-PVC insulated', '90 meters coil', 'ISI marked'] },
  { id: 9, name: 'Armoured Cable 4C x 16 sq.mm (per m)', brand: 'KEI', category: 'construction', price: 410, retail: 560, stock: 900, rating: 4.4, moq: 50, slabs: [[200, 385], [500, 365]], specs: ['Aluminium armoured', 'Per meter'] },
  { id: 10, name: 'LED Batten 20W (Pack of 4)', brand: 'Philips', category: 'home', price: 780, retail: 1120, stock: 90, rating: 4.3, moq: 1, slabs: [[10, 730]], specs: ['20W, 4ft', '6500K cool daylight'] },
  { id: 11, name: 'BLDC Ceiling Fan 1200mm', brand: 'Crompton', category: 'home', price: 2950, retail: 4100, stock: 40, rating: 4.6, moq: 1, slabs: [[5, 2800]], specs: ['5-star rated', 'Remote included'] },
  { id: 12, name: 'Industrial Contactor 3P 40A', brand: 'L&T', category: 'industry', price: 1980, retail: 2600, stock: 30, rating: 4.5, moq: 1, slabs: [[5, 1880]], specs: ['3 pole, 40A', '230V coil'] },
  { id: 13, name: 'PVC Conduit Pipe 25mm (Pack of 10)', brand: 'Finolex', category: 'construction', price: 820, retail: 1100, stock: 140, rating: 4.3, moq: 1, slabs: [[10, 770], [50, 720]], specs: ['25mm heavy duty', 'ISI marked', '3m length x 10'] },
  { id: 14, name: 'Commercial Distribution Board 12-Way', brand: 'Schneider', category: 'construction', price: 4200, retail: 5600, stock: 22, rating: 4.6, moq: 1, slabs: [[5, 3950]], specs: ['12 way, TPN', 'IP43, double door'] },
  { id: 15, name: 'Pump Starter DOL 5HP', brand: 'L&T', category: 'agriculture', price: 2350, retail: 3100, stock: 45, rating: 4.4, moq: 1, slabs: [[5, 2200]], specs: ['5HP, 415V', 'Overload protection'] },
  { id: 16, name: 'Submersible Flat Cable 3C x 2.5 sq.mm (per m)', brand: 'Polycab', category: 'agriculture', price: 78, retail: 105, stock: 2000, rating: 4.5, moq: 50, slabs: [[200, 72], [500, 68]], specs: ['Water resistant', 'For borewell pumps'] },
  { id: 17, name: 'LED Bulb 12W Cool Daylight (Pack of 4)', brand: 'Bajaj', category: 'home', price: 380, retail: 520, stock: 300, rating: 4.2, moq: 1, slabs: [[20, 350], [100, 320]], specs: ['12W, B22 base', '6500K', '1-yr replacement'] },
  { id: 18, name: 'Aeroslim BLDC Ceiling Fan 1200mm', brand: 'Orient', category: 'home', price: 3150, retail: 4300, stock: 36, rating: 4.5, moq: 1, slabs: [[5, 2990]], specs: ['5-star rated', 'Remote included', '28W motor'] },
  { id: 19, name: 'GM Modular Switch 6A (Pack of 10)', brand: 'GM', category: 'home', price: 590, retail: 820, stock: 150, rating: 4.4, moq: 1, slabs: [[10, 550], [50, 510]], specs: ['6A, 240V', 'Fire-retardant polycarbonate', 'Pack of 10'] },
  { id: 20, name: 'Lisha Slimz Modular Plate 8M', brand: 'Lisha', category: 'home', price: 240, retail: 330, stock: 95, rating: 4.3, moq: 1, slabs: [[20, 220], [100, 200]], specs: ['8 module', 'Slim profile finish'] },
  { id: 21, name: 'Anchor Roma Socket 16A (Pack of 5)', brand: 'Anchor', category: 'home', price: 520, retail: 700, stock: 110, rating: 4.5, moq: 1, slabs: [[10, 480]], specs: ['16A, 3-pin', 'Shuttered safety design'] },
].map((p) => ({
  ...p,
  image: { 1: '/images/switch.jpg', 2: '/images/switch.jpg', 4: '/images/mcb.png', 6: '/images/mcb.png', 7: '/images/wire.jpg', 8: '/images/wire.jpg', 11: '/images/fan.jpg' }[p.id] || img(p.brand),
  warranty: 1 + (p.id % 5),
  bulkReady: (p.slabs?.length || 0) > 0,
}))

export const getProduct = (id) => products.find((p) => p.id === Number(id))
export const savePct = (p) => Math.round(((p.retail - p.price) / p.retail) * 100)
export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN')

export const wholesalers = [
  { name: 'Sharma Electricals Wholesale', city: 'Indore' },
  { name: 'Kothari Trading Co.', city: 'Nagpur' },
  { name: 'Bharat Electro Distributors', city: 'Pune' },
  { name: 'Gupta Cable House', city: 'Jaipur' },
]
export const wholesalerOf = (p) => wholesalers[p.id % wholesalers.length]
export const brands = [...new Set(products.map((p) => p.brand))].sort()

const reviewPool = [
  ['Ramesh K.', 'Nashik', 'Got this at almost 30% less than my local shop. Genuine box, bill included.'],
  ['Sunita P.', 'Amravati', 'Delivery was quick for our town. My electrician was happy with the quality.'],
  ['Vikas D.', 'Latur', 'Used for my new house wiring. Great price for bulk quantity.'],
  ['Anil M.', 'Bhilai', 'Earlier I had to travel to Raipur for this. Now it comes home.'],
]
export const reviewsOf = (p) => reviewPool.slice(0, 2 + (p.id % 3)).map(([n, c, t], i) => ({ n, c, t, r: i % 3 === 2 ? 4 : 5 }))
export const relatedTo = (p) => products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4)

export const unitPrice = (p, qty) => {
  const s = [...(p.slabs || [])].reverse().find(([q]) => qty >= q)
  return s ? s[1] : p.price
}
