// Category 2: Modular Switches, Sockets & Wiring Accessories
// One product per brand and group; the exact item, rating, module size and finish are chosen on the product page.
// No prices yet: these are "price on request" until wholesalers quote.
export const SWITCH_CATEGORY = { id: 'switches', name: 'Modular Switches, Sockets & Wiring Accessories' }

const T = {
  switch: 'Modular Switches',
  socket: 'Modular Sockets',
  mod: 'Regulators, Dimmers & Indicators',
  plate: 'Cover Plates & Surface Boxes',
  acc: 'Non-Modular & Surface Accessories',
  bell: 'Door Bells & Smart Automation',
}
export const SWITCH_TYPES = Object.values(T)

const SWITCH_OPTIONS = [
  { key: 'Switch type', values: ['6A/10A 1-Way', '6A/10A 2-Way', '16A/20A Heavy Duty', '25A/32A DP with Indicator', 'Bell Push', 'Intermediate', 'Flat/Touch'] },
  { key: 'Modules', values: ['1M', '2M'], optional: true, hint: 'Bell push switches come in 1M and 2M' },
]
const SOCKET_OPTIONS = [
  { key: 'Socket type', values: ['6A 2-in-1 Universal', '6A 3-in-1 Universal', '6A Combi with Shutter', '16A Combi with Shutter', '25A Power Socket', 'International Travel Socket', 'Twin USB Charging (Type-A)', 'Twin USB Charging (Type-C PD)'] },
]
const MOD_OPTIONS = [
  { key: 'Accessory', values: ['Step Fan Regulator', 'Light Dimmer', 'LED Indicator Lamp', 'Blank Plate', 'Cord Outlet', 'TV Coaxial Jack', 'RJ45 Jack', 'RJ11 Jack', 'Foot/Step Light'] },
  { key: 'Regulator steps', values: ['4-Step', '5-Step'], optional: true, hint: 'For fan regulators' },
  { key: 'Load', values: ['100W', '120W'], optional: true, hint: 'For fan regulators and dimmers' },
  { key: 'Modules', values: ['1M', '2M'], optional: true },
]
const PLATE_OPTIONS = [
  { key: 'Plate product', values: ['Cover Plate', 'Surface Gang Box'] },
  { key: 'Plate size', values: ['1M', '2M', '3M', '4M', '6M', '8M Horizontal', '8M Vertical', '12M', '16M', '18M'] },
  { key: 'Plate finish', values: ['Polycarbonate', 'Glass', 'Wood', 'Metal'], optional: true },
]
const ACC_OPTIONS = [
  { key: 'Accessory type', values: ['Piano Type Switch', 'Piano Type Socket', 'Bed Switch', 'Angle Lamp Holder', 'Batten Lamp Holder', 'Pendant Lamp Holder', 'Ceiling Rose', '2-Pin Top', '3-Pin Top', 'Multi-Plug', 'Spike Guard', 'Extension Board'] },
  { key: 'Lamp holder material', values: ['Brass', 'Polycarbonate'], optional: true },
  { key: 'Amp rating', values: ['6A', '16A'], optional: true, hint: 'For 2-pin and 3-pin tops' },
]
const BELL_OPTIONS = [
  { key: 'Device', values: ['Ding-Dong Mechanical Bell', 'Cordless/Wireless Door Chime', 'Multi-Tune Musical Bell', 'Wi-Fi Smart Touch Switch', 'IR Blaster', 'Motion/Occupancy Sensor', 'Video Door Phone'] },
]
export const SWITCH_OPTION_SETS = [SWITCH_OPTIONS, SOCKET_OPTIONS, MOD_OPTIONS, PLATE_OPTIONS, ACC_OPTIONS, BELL_OPTIONS]

const GROUPS = [
  { code: 'EL-SW-01', img: 'switch', idBase: 300000, options: SWITCH_OPTIONS,
    brands: ['GM', 'Goldmedal', 'Lisha', 'Anchor', 'Legrand', 'Havells', 'Schneider', 'GreatWhite', 'Crabtree'],
    name: (b) => `${b} Modular Switches`,
    specs: ['series: Modular Switches', '6A / 10A: 1-way and 2-way switches', '16A / 20A: heavy duty switches', '25A / 32A: DP (double pole) switches with indicator', 'also: bell push switches (1M & 2M), intermediate switches, flat / touch switches', 'sold: per piece'] },
  { code: 'EL-SW-02', img: 'socket', idBase: 300100, options: SOCKET_OPTIONS,
    brands: ['GM', 'Goldmedal', 'Lisha', 'Anchor', 'Legrand', 'Havells', 'Schneider'],
    name: (b) => `${b} Modular Sockets`,
    specs: ['series: Modular Sockets', '6A: 2-in-1 and 3-in-1 universal sockets', '6A / 16A: combi sockets with shutter', '25A power sockets', 'also: international travel sockets', 'also: twin USB charging sockets (Type-A and Type-C PD)', 'sold: per piece'] },
  { code: 'EL-SW-03', img: 'mod', idBase: 300200, options: MOD_OPTIONS,
    brands: ['GM', 'Goldmedal', 'Lisha', 'Anchor', 'Legrand', 'Havells', 'Norisys'],
    name: (b) => `${b} Regulators, Dimmers & Indicators`,
    specs: ['series: Regulators, Dimmers & Indicators', 'fan regulators: 1M and 2M, 4-step and 5-step, 100W / 120W', 'also: light dimmers', 'also: LED indicator lamps (red / green), blank plates, cord outlets', 'also: TV coaxial, RJ45 and RJ11 jack modules, foot / step lights', 'sold: per piece'] },
  { code: 'EL-SW-04', img: 'plate', idBase: 300300, options: PLATE_OPTIONS,
    brands: ['GM', 'Goldmedal', 'Lisha', 'Anchor', 'Legrand', 'GreatWhite', 'Kolors'],
    name: (b) => `${b} Cover Plates & Surface Boxes`,
    specs: ['series: Cover Plates & Surface Boxes', 'sizes: 1M, 2M, 3M, 4M, 6M, 8M (horizontal and vertical), 12M, 16M, 18M', 'finishes: polycarbonate, glass, wood, metal', 'also: surface gang boxes', 'sold: per piece'] },
  { code: 'EL-SW-05', img: 'acc', idBase: 300400, options: ACC_OPTIONS,
    brands: ['Lisha', 'GM', 'Goldmedal', 'Anchor', 'Cona', 'Havells', 'Hi-Fi'],
    name: (b) => `${b} Non-Modular & Surface Accessories`,
    specs: ['series: Non-Modular & Surface Accessories', 'piano type switches and sockets, bed switches', 'lamp holders: angle, batten, pendant (brass and polycarbonate)', 'also: ceiling roses', 'tops: 2-pin and 3-pin (6A / 16A)', 'also: multi-plugs, spike guards, extension boards', 'sold: per piece'] },
  { code: 'EL-SW-06', img: 'bell', idBase: 300500, options: BELL_OPTIONS,
    brands: ['GM', 'Goldmedal', 'Legrand', 'Havells', 'Schneider', 'Anchor', 'Wipro'],
    name: (b) => `${b} Door Bells & Smart Automation`,
    specs: ['series: Door Bells & Smart Automation', 'ding-dong mechanical bells', 'cordless / wireless door chimes, multi-tune musical bells', 'Wi-Fi smart touch switches, IR blasters', 'motion / occupancy sensors, video door phones', 'sold: per piece'] },
]

export const switchProducts = GROUPS.flatMap((g) =>
  g.brands.map((brand, n) => ({
    id: g.idBase + 1 + n,
    name: g.name(brand),
    brand,
    category: SWITCH_CATEGORY.id,
    code: `${g.code}-${brand.replace(/[^A-Za-z]/g, '').toUpperCase()}`,
    price: 0,
    retail: 0,
    moq: 1,
    slabs: [],
    specs: g.specs,
    image: brand === 'Goldmedal' ? '/images/no-photo.svg' : `/images/switches/${brand.replace(/[^A-Za-z]/g, '').toLowerCase()}-${g.img}.jpg`,
    hasPhoto: brand !== 'Goldmedal',
    bulkReady: false,
    type: T[g.img],
    finish: '',
    options: g.options,
  }))
)
