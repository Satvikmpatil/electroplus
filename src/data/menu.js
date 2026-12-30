// Mega-menu structure. `type` matches a product type; `q` narrows by a search word.
const link = (label, type, q) => ({ label, to: `/products?${[type && `type=${encodeURIComponent(type)}`, q && `q=${encodeURIComponent(q)}`].filter(Boolean).join('&')}` })

export const menu = [
  {
    key: 'consumer',
    label: 'Consumer',
    groups: [
      { title: 'Switches & Sockets', items: [link('Switches', 'Switches'), link('Sockets & Plugs', 'Sockets & Plugs'), link('Plates & Frames', 'Plates & Frames'), link('Fan Regulators & Dimmers', 'Fans & Regulators'), link('Chargers & USB', 'Chargers & USB')] },
      { title: 'Lighting', items: [link('All Lighting', 'LED Lights & Bulbs'), link('Downlights', 'LED Lights & Bulbs', 'downlight'), link('Panel Lights', 'LED Lights & Bulbs', 'panel'), link('LED Bulbs', 'LED Lights & Bulbs', 'bulb'), link('Flood Lights', 'LED Lights & Bulbs', 'flood'), link('Battens', 'LED Lights & Bulbs', 'batten')] },
      { title: 'Wires & Boards', items: [link('Wires & Cables', 'Wires & Cables'), link('Distribution Boards', 'Distribution Boards'), link('Fuses', 'Fuses')] },
      { title: 'Home Security', items: [link('Doorbells & Security', 'Doorbells & Security'), link('Video Door Phones', 'Doorbells & Security', 'video'), link('Cameras', 'Doorbells & Security', 'camera')] },
    ],
  },
  {
    key: 'industrial',
    label: 'Industrial',
    groups: [
      { title: 'Circuit Breakers', items: [link('All Circuit Breakers', 'Circuit Breakers'), link('MCB', 'Circuit Breakers', 'mcb'), link('MCCB', 'Circuit Breakers', 'mccb'), link('RCCB', 'Circuit Breakers', 'rccb'), link('ACB', 'Circuit Breakers', 'acb')] },
      { title: 'Contactors & Relays', items: [link('All Contactors & Relays', 'Contactors & Relays'), link('Contactors', 'Contactors & Relays', 'contactor'), link('Relays', 'Contactors & Relays', 'relay'), link('Timers', 'Contactors & Relays', 'timer')] },
      { title: 'Switchgear & Control', items: [link('Switchgear & Industrial', 'Switchgear & Industrial'), link('Disconnectors', 'Switchgear & Industrial', 'disconnector'), link('Pilot Devices', 'Switchgear & Industrial', 'pilot'), link('Fuses', 'Fuses')] },
      { title: 'Panels & Cables', items: [link('Distribution Boards', 'Distribution Boards'), link('Wires & Cables', 'Wires & Cables')] },
    ],
  },
]
