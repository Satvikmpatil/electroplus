import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In development, serve /api/send-order-email from the same file Vercel runs in production,
// so the order email works with `npm run dev`.
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/send-order-email', async (req, res) => {
        const chunks = []
        let size = 0
        for await (const c of req) {
          size += c.length
          if (size > 4.5 * 1024 * 1024) { res.statusCode = 413; return res.end('{"error":"Request too large"}') }
          chunks.push(c)
        }
        try { req.body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {} } catch { req.body = {} }
        res.status = (code) => { res.statusCode = code; return res }
        res.json = (data) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)) }
        const { default: handler } = await server.ssrLoadModule('/api/send-order-email.js')
        return handler(req, res)
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localApi()],
})
