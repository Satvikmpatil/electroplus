// Shared settings for the bulk order (send your list, get a quotation) flow.

export const CITIES = [
  ['Hubballi', '580020'], ['Dharwad', '580001'], ['Belagavi', '590001'], ['Vijayapura', '586101'],
  ['Kalaburagi', '585101'], ['Ballari', '583101'], ['Bidar', '585401'], ['Raichur', '584101'],
  ['Gadag', '582101'], ['Bagalkot', '587101'], ['Koppal', '583231'], ['Haveri', '581110'],
]

export const QUOTE_HOURS = 4
// Business numbers. Chat links open the first one; both are shown in the footer.
export const PHONES = ['8660775634', '7026029095']
export const WHATSAPP = `91${PHONES[0]}`
// 8660775634 -> 86607 75634
export const formatPhone = (p) => `${p.slice(0, 5)} ${p.slice(5)}`
export const whatsappLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

// What happens after a customer sends a list: shown on the bulk page, its success screen and the home page.
export const BULK_STEPS = [
  ['Send your list', 'Upload Excel or PDF, or snap a photo of a handwritten list.'],
  ['Wholesalers quote', 'Verified wholesalers near you send their best price for each item.'],
  ['Quotation in {hours} hours', 'We send it on WhatsApp, and by email if you add one. Accept it or ask for a better price.'],
  ['Delivered to your site', 'Genuine products with a GST invoice, anywhere in North Karnataka.'],
]

export const BUYER_TYPES = ['Electrician / Contractor', 'Shop / Retailer', 'Builder / Developer', 'Factory / Industry', 'Home owner']
export const UNITS = ['pcs', 'coils', 'metres', 'boxes', 'sets']

// Files a customer may send: spreadsheets, documents, and photos of a handwritten list.
export const FILE_TYPES = ['xlsx', 'xls', 'csv', 'pdf', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png', 'webp', 'heic']
export const MAX_FILES = 5
// Files are emailed, so they must be small. Photos are shrunk before sending and may be
// larger when picked; Excel, PDF and Word files are sent as they are.
export const MAX_MB = 10 // photos
export const MAX_DOC_MB = 3 // Excel, PDF, Word, CSV, text
const PHOTO_TYPES = ['jpg', 'jpeg', 'png', 'webp', 'heic']
const ext = (name) => name.split('.').pop().toLowerCase()

// Adds incoming files to the current ones; returns the new list and any problems to show.
export function checkFiles(current, incoming, t = (s) => s) {
  const next = [...current]
  const problems = []
  for (const f of incoming) {
    if (!FILE_TYPES.includes(ext(f.name))) { problems.push(t('{name}: send Excel, CSV, PDF, Word or a photo', { name: f.name })); continue }
    const limit = PHOTO_TYPES.includes(ext(f.name)) ? MAX_MB : MAX_DOC_MB
    if (f.size > limit * 1024 * 1024) { problems.push(t('{name} is larger than {limit} MB. Send it to us on WhatsApp instead', { name: f.name, limit })); continue }
    if (next.some((x) => x.name === f.name && x.size === f.size)) continue
    if (next.length >= MAX_FILES) { problems.push(t('You can send up to {n} files', { n: MAX_FILES })); break }
    next.push(f)
  }
  return { next, problems }
}

const KEY = 'ep_bulk_requests'
export const loadRequests = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
export const saveRequests = (all) => localStorage.setItem(KEY, JSON.stringify(all))
