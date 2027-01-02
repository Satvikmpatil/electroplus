// Category 1: Wires, Cables & Conduit Piping Systems
// Group: House Wiring (Single Core). One product per brand, grade and size; colour and coil length are chosen on the product page.
// No prices yet: these are "price on request" until wholesalers quote.
export const WIRE_CATEGORY = { id: 'wires', name: 'Wires, Cables & Conduit Piping Systems' }
export const WIRE_TYPE = 'House Wiring (Single Core)'
export const FLEX_TYPE = 'Flexible Multicore Cables'
export const SUB_TYPE = 'Submersible & Flat Cables'
export const ARM_TYPE = 'Armoured & Service Cables'
export const COMM_TYPE = 'Communication & Data Cables'
export const CONDUIT_TYPE = 'PVC Conduits & Casing'
export const FITTING_TYPE = 'Conduit Fittings & Boxes'

const SIZE = (values) => ({ key: 'Size', values, unit: ' sq.mm' })

// Shoppers pick each option on the product page.
const HOUSE_OPTIONS = [
  { key: 'Grade', values: ['FR', 'FRLSH', 'ZHFR'], hint: 'FR: Flame Retardant · FRLSH: Low Smoke Halogen · ZHFR: Zero Halogen' },
  SIZE(['0.75', '1.0', '1.5', '2.5', '4.0', '6.0', '10.0', '16.0']),
  { key: 'Colour', values: ['Red', 'Yellow', 'Blue', 'Black', 'Green'] },
  { key: 'Coil length', values: ['90', '180', '270'], unit: ' m' },
]
const FLEX_OPTIONS = [
  { key: 'Cores', values: ['2', '3', '4'], unit: '-core' },
  { key: 'Shape', values: ['Round', 'Flat'] },
  SIZE(['0.5', '0.75', '1.0', '1.5', '2.5', '4.0']),
]

const SUB_OPTIONS = [
  SIZE(['1.5', '2.5', '4.0', '6.0', '10.0', '16.0']),
  { key: 'Sold as', values: ['Per metre', 'Full coil'] },
]
const ARM_OPTIONS = [
  { key: 'Cable type', values: ['Armoured UG Cable', 'Weatherproof Twin Flat Service Wire'] },
  { key: 'Insulation', values: ['XLPE', 'PVC'] },
  { key: 'Conductor', values: ['Aluminium', 'Copper'] },
  { key: 'Core config', values: ['2C', '3C', '3.5C', '4C'] },
  SIZE(['6', '10', '16', '25', '35', '50', '70', '95', '120', '150', '185', '240', '300', '400']),
]
const COMM_OPTIONS = [
  { key: 'Cable type', values: ['Coaxial TV Cable RG-6', 'Coaxial TV Cable RG-11', 'LAN Cable CAT5e', 'LAN Cable CAT6', 'LAN Cable CAT6A', 'Telephone Cable 1P', 'Telephone Cable 2P', 'Telephone Cable 4P', 'Telephone Cable 10P', 'Telephone Cable 20P', 'CCTV Cable 3+1', 'CCTV Cable 4+1', 'Speaker Wire'] },
  { key: 'Sold as', values: ['Per box', 'Per coil'] },
]
const CONDUIT_OPTIONS = [
  { key: 'Item', values: ['Rigid PVC Conduit Pipe', 'Casing-N-Capping Patti', 'Flexible Corrugated Pipe'] },
  { key: 'Class', values: ['LMS', 'MMS', 'HMS'], optional: true, hint: 'For rigid conduit pipes: light, medium or heavy mechanical stress' },
  { key: 'Conduit size', values: ['19', '20', '25', '32', '40', '50'], unit: ' mm' },
]
const FITTING_OPTIONS = [
  { key: 'Item', values: ['PVC Bend (Long)', 'PVC Bend (Short)', 'Coupler', 'Tee', 'Elbow', 'Circular Junction Box', 'Deep Box', 'Fan Hook Box', 'GI Concealed Modular Box', 'PVC Concealed Modular Box', 'Saddle', 'Clamp'] },
  { key: 'Ways', values: ['1-Way', '2-Way', '3-Way', '4-Way'], optional: true, hint: 'For circular junction boxes' },
  { key: 'Modules', values: ['1M', '2M', '3M', '4M', '6M', '8M', '12M', '18M'], optional: true, hint: 'For concealed modular boxes' },
]

// Every option the shop filters can offer (values merged across groups, sizes in numeric order).
export const WIRE_OPTION_SETS = [HOUSE_OPTIONS, FLEX_OPTIONS, SUB_OPTIONS, ARM_OPTIONS, COMM_OPTIONS, CONDUIT_OPTIONS, FITTING_OPTIONS]

const GROUPS = [
  {
    code: 'EL-WR-01', img: 'house', type: WIRE_TYPE, idBase: 200000, options: HOUSE_OPTIONS,
    brands: ['Polycab', 'Havells', 'Finolex', 'RR Kabel', 'KEI', 'Anchor', 'V-Guard'],
    name: (b) => `${b} PVC Insulated Copper Wire (House Wiring, Single Core)`,
    specs: [
      'series: House Wiring (Single Core)',
      'grades: FR (Flame Retardant), FRLSH (Low Smoke Halogen), ZHFR (Zero Halogen)',
      'insulation: PVC Insulated',
      'conductor: Copper',
      'sizes: 0.75, 1.0, 1.5, 2.5, 4.0, 6.0, 10.0, 16.0 sq.mm',
      'coil lengths: 90 m, 180 m, 270 m',
      'colours: Red, Yellow, Blue, Black, Green',
    ],
  },
  {
    code: 'EL-WR-02', img: 'flex', type: FLEX_TYPE, idBase: 200100, options: FLEX_OPTIONS,
    brands: ['Polycab', 'Finolex', 'RR Kabel', 'Havells', 'KEI'],
    name: (b) => `${b} Flexible Multicore Copper Cable (Round & Flat)`,
    specs: [
      'series: Flexible Multicore Cables',
      'cores: 2-core, 3-core, 4-core',
      'shape: Round & Flat',
      'conductor: Flexible Copper',
      'sizes: 0.5, 0.75, 1.0, 1.5, 2.5, 4.0 sq.mm',
      'coil length: 100 m',
    ],
  },
  {
    code: 'EL-WR-03', img: 'sub', type: SUB_TYPE, idBase: 200200, options: SUB_OPTIONS,
    brands: ['Finolex', 'Polycab', 'V-Guard', 'Texmo', 'Kalinga'],
    name: (b) => `${b} 3-Core PVC Insulated Flat Submersible Pump Cable`,
    specs: ['series: Submersible & Flat Cables', 'cores: 3-core flat', 'insulation: PVC Insulated', 'use: Submersible pump cable', 'sizes: 1.5, 2.5, 4.0, 6.0, 10.0, 16.0 sq.mm', 'sold: per metre or per coil'],
  },
  {
    code: 'EL-WR-04', img: 'arm', type: ARM_TYPE, idBase: 200300, options: ARM_OPTIONS,
    brands: ['Polycab', 'KEI', 'Havells', 'Finolex', 'Universal'],
    name: (b) => `${b} Armoured & Service Cable (UG / Twin Flat Service Wire)`,
    specs: ['series: Armoured & Service Cables', 'insulation: XLPE / PVC', 'conductor: Aluminium / Copper', 'cores: 2C, 3C, 3.5C, 4C', 'sizes: 6 sq.mm to 400 sq.mm', 'also: Weatherproof Twin Flat Service Wire', 'sold: per metre'],
  },
  {
    code: 'EL-WR-05', img: 'data', type: COMM_TYPE, idBase: 200400, options: COMM_OPTIONS,
    brands: ['Finolex', 'D-Link', 'Polycab', 'RR Kabel', 'Havells'],
    name: (b) => `${b} Communication & Data Cables`,
    specs: ['series: Communication & Data Cables', 'coaxial TV: RG-6, RG-11', 'LAN: CAT5e, CAT6, CAT6A', 'telephone pair: 1P, 2P, 4P, 10P, 20P', 'CCTV: 3+1, 4+1', 'also: Speaker wires', 'sold: per box or per coil'],
  },
  {
    code: 'EL-CN-01', img: 'pipe', type: CONDUIT_TYPE, idBase: 200500, options: CONDUIT_OPTIONS,
    brands: ['Precision', 'AKG', 'VIP', 'Polycab', 'GM', 'Astral'],
    name: (b) => `${b} PVC Conduit Pipes & Casing`,
    specs: ['series: PVC Conduits & Casing', 'rigid PVC conduit: LMS, MMS, HMS', 'conduit sizes: 19, 20, 25, 32, 40, 50 mm', 'casing-n-capping patti: 20 mm to 50 mm', 'also: Flexible corrugated pipes', 'sold: per pipe'],
  },
  {
    code: 'EL-CN-02', img: 'fit', type: FITTING_TYPE, idBase: 200600, options: FITTING_OPTIONS,
    brands: ['Precision', 'GM', 'Lisha', 'Anchor', 'Legrand', 'GreatWhite'],
    name: (b) => `${b} Conduit Fittings & Boxes`,
    specs: ['series: Conduit Fittings & Boxes', 'pvc bends: long and short', 'also: couplers, tees, elbows', 'junction boxes: circular 1-way to 4-way, deep boxes, fan hook boxes', 'concealed modular boxes: GI / PVC, 1M to 18M', 'also: saddles and clamps'],
  },
]

// One product per brand and group.
export const wireProducts = GROUPS.flatMap((g) =>
  g.brands.map((brand, n) => ({
    id: g.idBase + 1 + n,
    name: g.name(brand),
    brand,
    category: WIRE_CATEGORY.id,
    code: `${g.code}-${brand.replace(/[^A-Za-z]/g, '').toUpperCase()}`,
    price: 0,
    retail: 0,
    moq: 1,
    slabs: [],
    specs: g.specs,
    image: `/images/wires/${brand.replace(/[^A-Za-z]/g, '').toLowerCase()}-${g.img}.jpg`,
    hasPhoto: true,
    bulkReady: false,
    type: g.type,
    finish: '',
    options: g.options,
  }))
)
