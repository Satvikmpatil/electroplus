// Shared settings for the bulk order (send your list, get a quotation) flow.

export const CITIES = [
  ['Hubballi', '580020'], ['Dharwad', '580001'], ['Belagavi', '590001'], ['Vijayapura', '586101'],
  ['Kalaburagi', '585101'], ['Ballari', '583101'], ['Bidar', '585401'], ['Raichur', '584101'],
  ['Gadag', '582101'], ['Bagalkot', '587101'], ['Koppal', '583231'], ['Haveri', '581110'],
]

export const QUOTE_HOURS = 4
// Placeholder business number (same as the footer's WhatsApp link) until the real one is set.
export const WHATSAPP = '911800000000'
export const whatsappLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

// What happens after a customer sends a list: shown on the bulk page, its success screen and the home page.
export const BULK_STEPS = [
  ['Send your list', 'Upload Excel or PDF, or snap a photo of a handwritten list.'],
  ['Wholesalers quote', 'Verified wholesalers near you send their best price for each item.'],
  [`Quotation in ${QUOTE_HOURS} hours`, 'We send it on WhatsApp, and by email if you add one. Accept it or ask for a better price.'],
  ['Delivered to your site', 'Genuine products with a GST invoice, anywhere in North Karnataka.'],
]

export const BUYER_TYPES = ['Electrician / Contractor', 'Shop / Retailer', 'Builder / Developer', 'Factory / Industry', 'Home owner']
export const UNITS = ['pcs', 'coils', 'metres', 'boxes', 'sets']

// Files a customer may send: spreadsheets, documents, and photos of a handwritten list.
export const FILE_TYPES = ['xlsx', 'xls', 'csv', 'pdf', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png', 'webp', 'heic']
export const MAX_FILES = 5
export const MAX_MB = 10
const ext = (name) => name.split('.').pop().toLowerCase()

// Adds incoming files to the current ones; returns the new list and any problems to show.
export function checkFiles(current, incoming) {
  const next = [...current]
  const problems = []
  for (const f of incoming) {
    if (!FILE_TYPES.includes(ext(f.name))) { problems.push(`${f.name}: send Excel, CSV, PDF, Word or a photo`); continue }
    if (f.size > MAX_MB * 1024 * 1024) { problems.push(`${f.name}: larger than ${MAX_MB} MB`); continue }
    if (next.some((x) => x.name === f.name && x.size === f.size)) continue
    if (next.length >= MAX_FILES) { problems.push(`You can send up to ${MAX_FILES} files`); break }
    next.push(f)
  }
  return { next, problems }
}

const KEY = 'ep_bulk_requests'
export const loadRequests = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
export const saveRequests = (all) => localStorage.setItem(KEY, JSON.stringify(all))
