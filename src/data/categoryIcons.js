import { Cable, ToggleRight, ShieldCheck, Lightbulb, Fan, Heater, CookingPot, Wrench, Package } from 'lucide-react'

export const CATEGORY_ICONS = { wires: Cable, switches: ToggleRight, switchgear: ShieldCheck, lighting: Lightbulb, fans: Fan, appliances: Heater, kitchen: CookingPot, tools: Wrench }
export const categoryIcon = (id) => CATEGORY_ICONS[id] || Package

// Short names for tight spaces such as the category tiles on All Products.
const SHORT = {
  wires: 'Wires & Cables', switches: 'Switches & Sockets', switchgear: 'MCBs & Switchgear', lighting: 'Lighting',
  fans: 'Fans', appliances: 'Geysers & Inverters', kitchen: 'Kitchen & Home', tools: 'Tools & Hardware',
}
export const categoryShort = (c) => SHORT[c.id] || c.name
