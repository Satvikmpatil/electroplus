import { WIRE_OPTION_SETS } from './wires'
import { SWITCH_OPTION_SETS } from './switches'
import { CATALOG_OPTION_SETS } from './catalog'

// Every option the shop filters can offer: values merged across groups, sizes in numeric order.
const ALL = [...WIRE_OPTION_SETS, ...SWITCH_OPTION_SETS, ...CATALOG_OPTION_SETS].flat()
// Values like 6A / 10A / 63A or 3W / 9W sort by their number when they share a unit.
const num = (v) => /^\d+(\.\d+)?\D*$/.test(v)
const unitOf = (v) => v.replace(/^[\d.]+/, '')
export const ALL_OPTIONS = [...new Set(ALL.map((o) => o.key))].map((key) => {
  const same = ALL.filter((o) => o.key === key)
  const values = [...new Set(same.flatMap((o) => o.values))]
  if (values.every(num) && new Set(values.map(unitOf)).size === 1) values.sort((a, b) => parseFloat(a) - parseFloat(b))
  return { ...same[0], values }
})
