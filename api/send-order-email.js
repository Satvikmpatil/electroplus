// Vercel serverless function: emails a bulk order request to the shop.
// Runs on the server only; none of this reaches the browser.
// The Gmail app password is written here on purpose. Keep the GitHub repo private.
import nodemailer from 'nodemailer'

const EMAIL_SENDER_ADDRESS = 'socketkart@gmail.com'
const EMAIL_SENDER_PASSWORD = 'aucwpihxwghjwzpk' // Gmail app password
const ORDER_EMAIL_TO = 'mahanteshh043@gmail.com'

const MAX_FILES = 5
const MAX_TOTAL_BYTES = 3.5 * 1024 * 1024 // Vercel rejects request bodies over 4.5 MB

const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const cell = 'padding:6px 8px;border:1px solid #ddd'
const row = (label, value) => (value ? `<tr><td style="${cell};background:#f6f7fb;font-weight:bold">${label}</td><td style="${cell}">${esc(value)}</td></tr>` : '')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const user = EMAIL_SENDER_ADDRESS
  const pass = EMAIL_SENDER_PASSWORD
  const to = ORDER_EMAIL_TO

  const { ref, name, phone, email, address, pin, date, notes, items = [], files = [] } = req.body || {}
  if (!ref || !name || !phone || !address || !Array.isArray(items) || !Array.isArray(files)) {
    return res.status(400).json({ error: 'Invalid order' })
  }
  if (!items.length && !files.length) return res.status(400).json({ error: 'The order has no items or files' })
  if (items.length > 200 || files.length > MAX_FILES) return res.status(400).json({ error: 'Too many items or files' })

  const attachments = files.map((f) => ({
    filename: String(f.name || 'file').slice(0, 120),
    content: Buffer.from(String(f.data || ''), 'base64'),
    contentType: f.type || undefined,
  }))
  const totalBytes = attachments.reduce((s, a) => s + a.content.length, 0)
  if (totalBytes > MAX_TOTAL_BYTES) return res.status(413).json({ error: 'Files are too large to email' })

  const itemRows = items
    .map((it, i) => `<tr><td style="${cell}">${i + 1}</td><td style="${cell}">${esc(it.name)}</td><td style="${cell}">${esc(it.option || '')}</td><td style="${cell}">${esc(it.brand || '')}</td><td style="${cell};text-align:right">${esc(it.qty)}</td></tr>`)
    .join('')
  const when = date ? new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
<h2 style="margin:0 0 4px">New bulk order ${esc(ref)}</h2>
<p style="margin:0 0 12px;color:#555">Send the quotation to the customer on WhatsApp${email ? ' and email' : ''}.</p>
<table style="border-collapse:collapse;margin-bottom:16px">
${row('Name', name)}${row('WhatsApp', phone)}${row('Email', email)}${row('Address', address)}${row('Pincode', pin)}${row('Delivery date', when)}${row('Note', notes)}
</table>
${items.length ? `<h3 style="margin:0 0 6px">Products from the cart (${items.length})</h3>
<table style="border-collapse:collapse;margin-bottom:16px"><tr style="background:#f3f3f3"><th style="${cell}">#</th><th style="${cell}">Product</th><th style="${cell}">Option</th><th style="${cell}">Brand</th><th style="${cell}">Qty</th></tr>${itemRows}</table>` : ''}
${files.length ? `<h3 style="margin:0 0 6px">Uploaded list (${files.length} ${files.length === 1 ? 'file' : 'files'})</h3><p style="margin:0">Attached to this email: ${files.map((f) => esc(f.name)).join(', ')}</p>` : ''}
</div>`

  const summary = [items.length && `${items.length} products`, files.length && `${files.length} ${files.length === 1 ? 'file' : 'files'}`].filter(Boolean).join(', ')
  try {
    const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } })
    await transporter.sendMail({
      from: `"SocketKart Orders" <${user}>`,
      to,
      replyTo: email || undefined,
      subject: `New bulk order ${ref} - ${name} - ${summary}`,
      html,
      attachments,
    })
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Order email failed:', err.message)
    return res.status(502).json({ error: 'Could not send the email' })
  }
}
