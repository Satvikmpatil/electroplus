// Categories 3 to 8 of the master electrical catalogue.
// One product per brand and sub-category; the exact item and variant are chosen on the product page.
// No prices yet: these are "price on request" until wholesalers quote.
// Options only list values given in the catalogue; ranges (for example "100Ah to 220Ah") stay in the specifications.

const opt = (key, values, extra = {}) => ({ key, values, ...extra })
const optional = (key, values, hint) => opt(key, values, { optional: true, ...(hint ? { hint } : {}) })
const WATTS = (list) => list.map((w) => `${w}W`)
const LIGHT_COLOUR = ['Cool Day Light', 'Warm White', 'Neutral White']

export const CATALOG = [
  {
    id: 'switchgear',
    name: 'Switchgear, Protection Devices & Distribution Boards',
    idBase: 400000,
    groups: [
      {
        code: 'EL-SG-01', type: 'MCBs & Isolators',
        brands: ['Legrand', 'Schneider', 'Havells', 'L&T', 'Siemens', 'ABB', 'Anchor', 'Polycab'],
        options: [
          opt('Device', ['MCB', 'Main Isolator Switch']),
          opt('Poles', ['SP', 'SPN', 'DP', 'TP', 'TPN', 'FP'], { hint: 'Isolators come in DP, TP and FP' }),
          optional('Curve', ['B Curve', 'C Curve'], 'For MCBs'),
          opt('Rating', ['6A', '10A', '16A', '20A', '25A', '32A', '40A', '50A', '63A', '100A'], { hint: 'MCBs 6A to 63A · Isolators 32A, 40A, 63A, 100A' }),
        ],
        specs: ['MCBs: SP, SPN, DP, TP, TPN, FP', 'curves: B and C', 'MCB ratings: 6A to 63A', 'breaking capacity: 10kA', 'main isolator switches: 32A, 40A, 63A, 100A (DP / TP / FP)', 'sold: per piece'],
      },
      {
        code: 'EL-SG-02', type: 'RCCB, RCBO & Surge Protection',
        brands: ['Legrand', 'Schneider', 'Havells', 'Siemens', 'ABB', 'L&T', 'IndoAsian'],
        options: [
          opt('Device', ['RCCB', 'RCBO', 'SPD Type 1+2', 'SPD Type 2', 'Voltage Protection Relay']),
          optional('Poles', ['2P', '4P'], 'For RCCBs'),
          optional('Rating', ['25A', '32A', '40A', '63A'], 'For RCCBs'),
          optional('Sensitivity', ['30mA', '100mA', '300mA'], 'For RCCBs'),
        ],
        specs: ['RCCBs: 2P and 4P', 'RCCB ratings: 25A, 32A, 40A, 63A', 'sensitivity: 30mA, 100mA, 300mA', 'also: RCBOs', 'surge protection: SPD Type 1+2 and Type 2', 'also: voltage protection relays', 'sold: per piece'],
      },
      {
        code: 'EL-SG-03', type: 'Distribution Boards & Enclosures',
        brands: ['Legrand', 'Havells', 'Schneider', 'Anchor', 'L&T', 'GreatWhite', 'HPL'],
        options: [
          opt('Board type', ['SPN DB', 'TPN DB', 'Per-Phase Isolation DB', 'Metal MCB Enclosure', 'Plastic MCB Enclosure', 'AC Box 20A (Plug & Socket with MCB)', 'AC Box 32A (Plug & Socket with MCB)']),
          optional('DB ways', ['4 Way', '6 Way', '8 Way', '12 Way', '16 Way'], 'SPN: 4 to 16 way · TPN: 4 to 12 way'),
          optional('Door', ['Single Door', 'Double Door'], 'For SPN DBs'),
          optional('Orientation', ['Horizontal', 'Vertical'], 'For TPN DBs'),
        ],
        specs: ['SPN DBs: 4, 6, 8, 12, 16 way (single and double door)', 'TPN DBs: 4, 6, 8, 12 way (horizontal and vertical)', 'also: per-phase isolation DBs', 'also: metal and plastic MCB enclosures', 'AC boxes: 20A / 32A plug and socket with MCB', 'sold: per piece'],
      },
      {
        code: 'EL-SG-04', type: 'Heavy Switchgear & Meters',
        brands: ['L&T', 'Schneider', 'Siemens', 'ABB', 'Havells', 'HPL', 'C&S', 'Salzer'],
        options: [
          opt('Equipment', ['MCCB 3P', 'MCCB 4P', 'Switch Fuse Unit (Rewirable)', 'Switch Fuse Unit (HRC)', 'Manual Changeover Switch', 'Automatic Transfer Switch (ATS)', 'Busbar Chamber', 'Digital Energy Meter (Single Phase)', 'Digital Energy Meter (3-Phase)', 'Analog Energy Meter (Single Phase)', 'Analog Energy Meter (3-Phase)']),
        ],
        specs: ['MCCBs: 3P / 4P, 63A to 800A', 'main switch fuse units: rewirable / HRC, 16A to 400A', 'changeover switches: manual and automatic (ATS), 32A to 250A', 'also: busbar chambers', 'energy meters: digital and analog, single and 3-phase', 'rating: tell us the current rating you need in the quote request', 'sold: per piece'],
      },
    ],
  },
  {
    id: 'lighting',
    name: 'Indoor, Outdoor & Decorative Lighting',
    idBase: 500000,
    groups: [
      {
        code: 'EL-LT-01', type: 'LED Bulbs & Battens',
        brands: ['Philips', 'Syska', 'Havells', 'Crompton', 'Wipro', 'Bajaj', 'Halonix', 'Surya', 'Eveready'],
        options: [
          opt('Lamp type', ['LED Bulb', 'Inverter Emergency Rechargeable Bulb', 'LED Tube Batten']),
          opt('Wattage', WATTS([0.5, 3, 5, 7, 9, 10, 12, 15, 20, 24, 30, 40, 50]), { hint: 'Bulbs: 0.5W zero-watt to 50W high-wattage · Battens: 5W/1ft, 10W/2ft, 20W/4ft, 24W/4ft' }),
          optional('Cap', ['B22', 'E27'], 'For bulbs'),
          opt('Light colour', LIGHT_COLOUR),
        ],
        specs: ['LED bulbs: 0.5W, 3W, 5W, 7W, 9W, 12W, 15W, 20W, 30W, 40W, 50W', 'caps: B22 and E27', 'colours: cool day light, warm white, neutral white', 'also: inverter emergency rechargeable bulbs', 'LED tube battens: 5W/1ft, 10W/2ft, 20W/4ft, 24W/4ft', 'sold: per piece'],
      },
      {
        code: 'EL-LT-02', type: 'Ceiling & Recessed Panel Lights',
        brands: ['Philips', 'Havells', 'Wipro', 'Crompton', 'Syska', 'Jaguar', 'Orient', 'GM'],
        options: [
          opt('Light fitting', ['Slim Round Downlight', 'Slim Square Downlight', 'Surface Mounted Panel', 'COB Spotlight (Tiltable)', 'COB Spotlight (Fixed)', '3-in-1 Colour Changing Panel', '2x2 Office Panel']),
          opt('Wattage', WATTS([3, 6, 9, 12, 15, 18, 22, 36, 40]), { hint: 'Downlights 3W to 22W · 2x2 office panels 36W / 40W' }),
          optional('Light colour', LIGHT_COLOUR),
        ],
        specs: ['slim round and square recessed downlights: 3W, 6W, 9W, 12W, 15W, 18W, 22W', 'also: surface mounted panels', 'COB spotlights: tiltable and fixed', 'also: 3-in-1 colour changing panels', '2x2 architectural office panels: 36W / 40W', 'sold: per piece'],
      },
      {
        code: 'EL-LT-03', type: 'Strip, Profile & Cove Lighting',
        brands: ['Philips', 'Havells', 'Wipro', 'Syska', 'GM', 'Goldmedal', 'Hybec'],
        options: [
          opt('Strip product', ['LED Strip Light 12V DC', 'LED Strip Light 24V DC', '220V AC Rope Light', 'Aluminium Profile (Recessed)', 'Aluminium Profile (Surface)', 'Aluminium Profile (Corner)', 'Constant Voltage SMPS Driver']),
          optional('Strip colour', ['Single Colour', 'RGB'], 'For strips and rope lights'),
          optional('Roll length', ['5 m', '50 m'], 'For strips and rope lights'),
        ],
        specs: ['LED strip lights: 5 m / 50 m rolls', 'voltages: 12V / 24V DC and 220V AC rope lights', 'colours: single colour and RGB', 'aluminium LED profiles: recessed, surface, corner', 'constant voltage SMPS drivers: 2A to 30A', 'sold: per roll or piece'],
      },
      {
        code: 'EL-LT-04', type: 'Outdoor, Street & Industrial Lights',
        brands: ['Philips', 'Havells', 'Bajaj', 'Crompton', 'Halonix', 'Surya', 'Wipro'],
        options: [
          opt('Outdoor light', ['Flood Light (IP65/IP66)', 'Street Light', 'Highbay Industrial Light', 'Gate/Pillar Light', 'Bulkhead Light', 'Garden Spike Light', 'Bollard Light', 'Solar Street Light', 'Solar Garden Light']),
          optional('Wattage', WATTS([30, 50, 100, 150, 200, 400]), 'For flood lights. Street lights: 24W to 150W'),
        ],
        specs: ['IP65 / IP66 LED flood lights: 30W, 50W, 100W, 150W, 200W, 400W', 'LED street lights: 24W to 150W', 'also: highbay industrial lights', 'also: gate / pillar lights, bulkhead lights', 'also: garden spike and bollard lights', 'also: solar street and garden lights', 'sold: per piece'],
      },
      {
        code: 'EL-LT-05', type: 'Decorative & Smart Lighting',
        brands: ['Philips', 'Wipro', 'Havells', 'Tisva', 'Bajaj', 'Syska'],
        options: [
          opt('Decor light', ['Chandelier (Jhumar)', 'Pendant/Hanging Light', 'Wall Sconce', 'Mirror/Picture Light', 'Track Light', 'Smart RGB Bulb (Wi-Fi/Bluetooth)', 'Smart RGB Batten (Wi-Fi/Bluetooth)']),
        ],
        specs: ['chandeliers (jhumars)', 'pendant / hanging lights', 'wall sconces', 'mirror / picture lights', 'track lights', 'smart: Wi-Fi / Bluetooth RGB bulbs and battens (Philips WiZ and others)', 'sold: per piece'],
      },
    ],
  },
  {
    id: 'fans',
    name: 'Fans & Ventilation Appliances',
    idBase: 600000,
    groups: [
      {
        code: 'EL-FN-01', type: 'Ceiling Fans',
        brands: ['Crompton', 'Atomberg', 'Havells', 'Orient', 'Usha', 'Bajaj', 'V-Guard', 'Polycab', 'Luminous'],
        options: [
          opt('Fan type', ['High-Speed Induction', 'BLDC Energy-Saving (Remote)', 'Decorative/Underlight', 'Anti-Dust']),
          opt('Sweep', ['600', '900', '1050', '1200', '1400'], { unit: ' mm', hint: '600 mm = 24" · 900 mm = 36" · 1050 mm = 42" · 1200 mm = 48" · 1400 mm = 56"' }),
        ],
        specs: ['types: standard high-speed induction, BLDC energy-saving remote, decorative / underlight, anti-dust', 'sweeps: 600 mm (24"), 900 mm (36"), 1050 mm (42"), 1200 mm (48"), 1400 mm (56")', 'sold: per piece'],
      },
      {
        code: 'EL-FN-02', type: 'Table, Pedestal & Wall Fans',
        brands: ['Usha', 'Crompton', 'Havells', 'Bajaj', 'Orient', 'V-Guard', 'Atomberg'],
        options: [
          opt('Fan type', ['Table Fan', 'Pedestal Fan (High-Speed)', 'Pedestal Mist Fan', 'Wall-Mounted Fan', 'Cabin/Personal Fan', 'Tower Fan']),
          optional('Sweep', ['300', '400', '450'], 'Table: 300 / 400 mm · Pedestal: 400 / 450 mm · Wall: 300 / 400 / 450 mm'),
        ],
        specs: ['table fans: 300 mm / 400 mm', 'pedestal / stand fans: 400 mm / 450 mm, high-speed and mist', 'wall-mounted fans: 300 mm / 400 mm / 450 mm', 'also: cabin / personal fans, tower fans', 'sold: per piece'],
      },
      {
        code: 'EL-FN-03', type: 'Exhaust & Industrial Fans',
        brands: ['Crompton', 'Havells', 'Usha', 'Orient', 'Bajaj', 'Luminous', 'Almonard'],
        options: [
          opt('Fan type', ['Plastic Ventilation Fan', 'Metal Ventilation Fan', 'Heavy-Duty Industrial Exhaust Fan', 'Air Circulator (Pedestal)', 'Air Circulator (Wall)']),
          optional('Sweep', ['150', '200', '250', '300'], 'Ventilation fans: 150 mm (6") to 300 mm (12") · Industrial exhaust: 300 mm to 600 mm'),
        ],
        specs: ['bathroom / kitchen ventilation fans (plastic and metal): 150 mm / 6", 200 mm / 8", 250 mm / 10", 300 mm / 12"', 'heavy-duty industrial exhaust fans: 300 mm to 600 mm', 'air circulators: pedestal and wall', 'sold: per piece'],
      },
    ],
  },
  {
    id: 'appliances',
    name: 'Water Heaters, Air Treatment & Power Backup',
    idBase: 700000,
    groups: [
      {
        code: 'EL-AP-01', type: 'Water Heaters (Geysers)',
        brands: ['Racold', 'A.O. Smith', 'Crompton', 'V-Guard', 'Havells', 'Bajaj', 'Usha', 'Orient'],
        options: [
          opt('Heater type', ['Instant Geyser', 'Storage Water Heater (Vertical)', 'Storage Water Heater (Horizontal)', 'Immersion Rod']),
          optional('Capacity', ['1L', '3L', '5L', '6L', '10L', '15L', '25L', '35L', '50L'], 'Instant: 1L, 3L, 5L · Storage: 6L to 50L'),
          optional('Power', ['3kW', '4.5kW', '1000W', '1500W', '2000W'], 'Instant geysers: 3kW / 4.5kW · Immersion rods: 1000W to 2000W'),
        ],
        specs: ['instant electric geysers: 1L, 3L, 5L (3kW / 4.5kW)', 'storage water heaters: 6L, 10L, 15L, 25L, 35L, 50L (vertical and horizontal, 5-star)', 'immersion water heating rods: 1000W, 1500W, 2000W', 'sold: per piece'],
      },
      {
        code: 'EL-AP-02', type: 'Air Coolers & Room Heaters',
        brands: ['Symphony', 'Crompton', 'Bajaj', 'Kenstar', 'Havells', 'Orient', 'Usha', 'V-Guard'],
        options: [
          opt('Appliance', ['Desert Air Cooler', 'Personal/Room Air Cooler', 'Tower Cooler', 'Window Cooler', 'Quartz Room Heater', 'Halogen Room Heater', 'Fan Blower Heater', 'Oil-Filled Radiator']),
          optional('Radiator fins', ['9 Fin', '11 Fin', '13 Fin'], 'For oil-filled radiators'),
        ],
        specs: ['desert air coolers: 50L to 100L', 'personal / room air coolers: 20L to 45L', 'also: tower coolers, window coolers', 'room heaters: quartz, halogen, fan blower', 'oil-filled radiators: 9 / 11 / 13 fin', 'sold: per piece'],
      },
      {
        code: 'EL-AP-03', type: 'Inverters, UPS, Batteries & Stabilizers',
        brands: ['Luminous', 'Microtek', 'V-Guard', 'Exide', 'Amaron', 'Livguard', 'Su-Kam'],
        options: [
          opt('Power product', ['Pure Sine Wave Inverter/UPS', 'Tubular Inverter Battery', 'Voltage Stabilizer (Mainline)', 'Voltage Stabilizer (AC)', 'Voltage Stabilizer (Refrigerator)', 'Voltage Stabilizer (TV)', 'Solar Inverter', 'Solar Panel']),
        ],
        specs: ['pure sine wave home inverters / UPS: 700VA to 5kVA', 'tubular inverter batteries: 100Ah to 220Ah', 'automatic voltage stabilizers: mainline, AC, refrigerator, TV', 'also: solar inverters and panels', 'capacity: tell us the VA / Ah you need in the quote request', 'sold: per piece'],
      },
      {
        code: 'EL-AP-04', type: 'Domestic Water Pumps',
        brands: ['Crompton', 'Kirloskar', 'V-Guard', 'Havells', 'Texmo', 'CRI', 'Lubi'],
        options: [
          opt('Pump type', ['Self-Priming Monoblock', 'Centrifugal', 'Pressure Booster', 'Openwell Submersible', 'Borewell Submersible', 'Automatic Water Level Controller']),
          optional('Pump power', ['0.5 HP', '1 HP'], 'For self-priming monoblock pumps'),
        ],
        specs: ['self-priming monoblock pumps: 0.5 HP, 1 HP', 'also: centrifugal pumps, pressure booster pumps', 'submersible pumps: openwell and borewell', 'also: automatic water level controllers', 'sold: per piece'],
      },
    ],
  },
  {
    id: 'kitchen',
    name: 'Kitchen & Home Electrical Appliances',
    idBase: 800000,
    groups: [
      {
        code: 'EL-KT-01', type: 'Food Preparation Appliances',
        brands: ['Philips', 'Bajaj', 'Preethi', 'Prestige', 'Butterfly', 'Havells', 'Crompton', 'Usha', 'Atomberg'],
        options: [
          opt('Appliance', ['Mixer Grinder', 'Juicer Mixer Grinder (JMG)', 'Cold Press Slow Juicer', 'Wet Grinder (2L Table-Top)', 'Hand Blender', 'Food Processor', 'Electric Chopper']),
          optional('Wattage', WATTS([500, 750, 1000]), 'For mixer grinders'),
          optional('Jars', ['3 Jars', '4 Jars'], 'For mixer grinders'),
        ],
        specs: ['mixer grinders: 500W, 750W, 1000W with 3 / 4 jars', 'also: juicer mixer grinders (JMG), cold press slow juicers', 'wet grinders: 2L table-top', 'also: hand blenders, food processors, electric choppers', 'sold: per piece'],
      },
      {
        code: 'EL-KT-02', type: 'Cooking & Heating Appliances',
        brands: ['Philips', 'Prestige', 'Bajaj', 'Havells', 'Morphy Richards', 'Pigeon', 'Usha', 'Butterfly'],
        options: [
          opt('Appliance', ['Induction Cooktop', 'Infrared Cooktop', 'Electric Kettle', 'Rice Cooker', 'OTG (Oven Toaster Griller)', 'Microwave Oven', 'Air Fryer', 'Sandwich Maker', 'Pop-Up Toaster']),
        ],
        specs: ['induction cooktops: 1600W to 2200W', 'also: infrared cooktops', 'electric kettles: 1L to 1.8L', 'also: rice cookers', 'OTG (oven toaster grillers): 18L to 60L', 'also: microwave ovens, air fryers, sandwich makers, pop-up toasters', 'sold: per piece'],
      },
      {
        code: 'EL-KT-03', type: 'Garment Care & Home Utility',
        brands: ['Philips', 'Bajaj', 'Havells', 'Usha', 'Morphy Richards', 'Kent', 'Eureka Forbes', 'Faber'],
        options: [
          opt('Appliance', ['Dry Iron', 'Steam Iron', 'Garment Steamer', 'Vacuum Cleaner (Dry)', 'Vacuum Cleaner (Wet & Dry)', 'Robotic Vacuum Cleaner', 'Water Purifier (RO+UV+UF)', 'Electric Chimney Hood']),
          optional('Wattage', WATTS([750, 1000, 1200]), 'For dry irons'),
        ],
        specs: ['dry irons: 750W, 1000W, 1200W', 'also: steam irons, garment steamers', 'vacuum cleaners: dry, wet & dry, robotic', 'water purifiers: RO + UV + UF', 'also: electric chimney hoods', 'sold: per piece'],
      },
      {
        code: 'EL-KT-04', type: 'Large Home Appliances',
        brands: ['Lloyd', 'Voltas', 'Blue Star', 'LG', 'Samsung', 'Daikin', 'Whirlpool', 'Bosch'],
        options: [
          opt('Appliance', ['Split AC', 'Window AC', 'Single Door Refrigerator', 'Double Door Refrigerator', 'Side-by-Side Refrigerator', 'Semi-Automatic Washing Machine', 'Top Load Washing Machine', 'Front Load Washing Machine', 'LED Smart TV']),
          optional('AC tonnage', ['1 Ton', '1.5 Ton', '2 Ton'], 'For air conditioners'),
          optional('Star rating', ['3 Star', '5 Star'], 'For inverter air conditioners'),
        ],
        specs: ['split and window air conditioners: 1 / 1.5 / 2 ton, 3 / 5 star inverter', 'refrigerators: single door, double door, side-by-side', 'washing machines: semi-automatic, top load, front load', 'also: LED smart TVs', 'availability: not every brand makes every appliance; we confirm in the quotation', 'sold: per piece'],
      },
    ],
  },
  {
    id: 'tools',
    name: 'Installation Hardware, Tools & Electrical Consumables',
    idBase: 900000,
    groups: [
      {
        code: 'EL-TL-01', type: 'Consumables & Terminations',
        brands: ['Anchor', 'Steelgrip', 'Dowells', '3M', 'Jainson', 'TruePower'],
        options: [
          opt('Item', ['PVC Insulation Tape', 'Copper Cable Lug', 'Aluminium Cable Lug', 'Thimble', 'Brass Cable Gland', 'PVC Cable Gland', 'Nylon Cable Tie', 'PVC Gitti/Wall Plug', 'Wood Screw', 'Metal Screw', 'Copper Earthing Electrode', 'GI Pipe Earthing Electrode', 'Earthing Plate', 'Earthing Compound']),
        ],
        specs: ['PVC electrical insulation tapes', 'copper / aluminium cable lugs and thimbles', 'cable glands: brass / PVC', 'nylon cable ties: 100 mm to 400 mm', 'also: PVC gitti / wall plugs, wood / metal screws', 'earthing: copper / GI pipe and plate electrodes, earthing compound', 'sold: per pack'],
      },
      {
        code: 'EL-TL-02', type: 'Electrician Tools & Testers',
        brands: ['Taparia', 'Bosch', 'Stanley', 'Fluke', 'Meco', 'Soldron'],
        options: [
          opt('Tool', ['Neon Line Tester', 'Digital Line Tester', 'Insulated Screwdriver', 'Combination Plier', 'Wire Stripper', 'Wire Cutter', 'Crimping Tool', 'Digital Clamp Meter', 'Multimeter', 'Soldering Iron', 'Solder Wire', 'Wall Chaser', 'Drill Machine']),
        ],
        specs: ['neon / digital line testers', 'insulated screwdrivers and combination pliers', 'wire strippers and cutters, crimping tools', 'digital clamp meters and multimeters', 'soldering irons and solder wire', 'wall chasers / drill machines', 'sold: per piece'],
      },
    ],
  },
]

export const CATALOG_CATEGORIES = CATALOG.map(({ id, name }) => ({ id, name }))
export const CATALOG_OPTION_SETS = CATALOG.flatMap((c) => c.groups.map((g) => g.options))
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
// Only these have a checked photo in public/images/catalog; the rest show the placeholder.
const PHOTOS = new Set([
  'el-sg-01-legrand', 'el-sg-01-schneider', 'el-sg-01-havells', 'el-sg-01-lt', 'el-sg-01-siemens',
  'el-sg-01-abb', 'el-sg-01-anchor', 'el-sg-01-polycab', 'el-sg-02-legrand', 'el-fn-01-crompton',
])
const photoKey = (code, brand) => `${code.toLowerCase()}-${slug(brand)}`
export const catalogImage = (code, brand) =>
  PHOTOS.has(photoKey(code, brand)) ? `/images/catalog/${photoKey(code, brand)}.jpg` : '/images/no-photo.svg'

export const catalogProducts = CATALOG.flatMap((c) =>
  c.groups.flatMap((g, gi) =>
    g.brands.map((brand, n) => ({
      id: c.idBase + gi * 100 + n + 1,
      name: `${brand} ${g.type}`,
      brand,
      category: c.id,
      code: `${g.code}-${slug(brand).toUpperCase()}`,
      price: 0,
      retail: 0,
      moq: 1,
      slabs: [],
      specs: [`series: ${g.type}`, ...g.specs],
      image: catalogImage(g.code, brand),
      hasPhoto: PHOTOS.has(photoKey(g.code, brand)),
      bulkReady: false,
      type: g.type,
      finish: '',
      options: g.options,
    }))
  )
)
