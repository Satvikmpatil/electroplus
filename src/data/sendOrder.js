// Sends a bulk order to /api/send-order-email, which emails it to the shop.
// Files go along as attachments. Photos are shrunk first so the request stays under
// Vercel's 4.5 MB limit; a photo of a handwritten list stays readable at 1600 px.

export const MAX_EMAIL_MB = 3.5
const MAX_SIDE = 1600

async function shrinkImage(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file
  try {
    const bmp = await createImageBitmap(file)
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bmp.width * scale)
    canvas.height = Math.round(bmp.height * scale)
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#fff' // PNGs with transparency get a white background instead of black
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.82))
    if (!blob || blob.size >= file.size) return file
    return new File([blob], file.name.replace(/\.(png|webp|jpe?g)$/i, '') + '.jpg', { type: 'image/jpeg' })
  } catch {
    return file // the browser can't read it (e.g. HEIC outside Safari): send as is
  }
}

const toBase64 = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1] || '')
    r.onerror = () => reject(r.error)
    r.readAsDataURL(blob)
  })

export async function sendOrderEmail(order, files, t = (s) => s) {
  const ready = await Promise.all(files.map(shrinkImage))
  const bytes = ready.reduce((s, f) => s + f.size, 0)
  if (bytes > MAX_EMAIL_MB * 1024 * 1024) {
    const mb = (bytes / 1024 / 1024).toFixed(1)
    throw new Error(t('Your files are {mb} MB together, more than the {max} MB we can send. Remove a file, or send the big ones to us on WhatsApp.', { mb, max: MAX_EMAIL_MB }))
  }
  const attachments = await Promise.all(ready.map(async (f) => ({ name: f.name, type: f.type, data: await toBase64(f) })))

  let res
  try {
    res = await fetch('/api/send-order-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...order, files: attachments }),
    })
  } catch {
    throw new Error(t('No internet connection. Check your connection and try again, or send your list on WhatsApp.'))
  }
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({}))
    throw new Error(res.status === 413 ? t('Your files are too large to send. Remove a file, or send it on WhatsApp.') : t('We could not send your request. Please try again, or send it on WhatsApp.') + (error ? ` (${error})` : ''))
  }
}
