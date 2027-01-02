import { Cable, ToggleRight, ShieldCheck, Lightbulb, Fan, Heater, CookingPot, Wrench, Package } from 'lucide-react'

export const CATEGORY_ICONS = { wires: Cable, switches: ToggleRight, switchgear: ShieldCheck, lighting: Lightbulb, fans: Fan, appliances: Heater, kitchen: CookingPot, tools: Wrench }
export const categoryIcon = (id) => CATEGORY_ICONS[id] || Package
