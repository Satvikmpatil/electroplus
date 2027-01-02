// Mega-menu structure. `type` matches a product type (sub-category name).
const link = (label, type) => ({ label, to: `/products?type=${encodeURIComponent(type)}` })
const types = (...names) => names.map((n) => link(n, n))

export const menu = [
  {
    key: 'consumer',
    label: 'Consumer',
    groups: [
      { title: 'Switches & Sockets', items: types('Modular Switches', 'Modular Sockets', 'Regulators, Dimmers & Indicators', 'Cover Plates & Surface Boxes', 'Non-Modular & Surface Accessories', 'Door Bells & Smart Automation') },
      { title: 'Lighting', items: types('LED Bulbs & Battens', 'Ceiling & Recessed Panel Lights', 'Strip, Profile & Cove Lighting', 'Outdoor, Street & Industrial Lights', 'Decorative & Smart Lighting') },
      { title: 'Fans, Heating & Cooling', items: types('Ceiling Fans', 'Table, Pedestal & Wall Fans', 'Exhaust & Industrial Fans', 'Water Heaters (Geysers)', 'Air Coolers & Room Heaters') },
      { title: 'Kitchen & Home Appliances', items: types('Food Preparation Appliances', 'Cooking & Heating Appliances', 'Garment Care & Home Utility', 'Large Home Appliances') },
    ],
  },
  {
    key: 'industrial',
    label: 'Industrial',
    groups: [
      { title: 'Wires & Cables', items: types('House Wiring (Single Core)', 'Flexible Multicore Cables', 'Submersible & Flat Cables', 'Armoured & Service Cables', 'Communication & Data Cables') },
      { title: 'Conduits & Switchgear', items: types('PVC Conduits & Casing', 'Conduit Fittings & Boxes', 'MCBs & Isolators', 'RCCB, RCBO & Surge Protection', 'Distribution Boards & Enclosures', 'Heavy Switchgear & Meters') },
      { title: 'Power Backup & Pumps', items: types('Inverters, UPS, Batteries & Stabilizers', 'Domestic Water Pumps') },
      { title: 'Tools & Consumables', items: types('Consumables & Terminations', 'Electrician Tools & Testers') },
    ],
  },
]
