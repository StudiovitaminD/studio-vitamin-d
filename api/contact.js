import { contactFields } from '../src/pages/contact/contactData.js'

const reply = (status, ok) => Response.json({ ok }, {
  status,
  headers: { 'Cache-Control': 'no-store' },
})

// This route runs on the server, not in the Vite client bundle.
export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } })
    }

    const endpoint = process.env.CONTACT_WEBHOOK_URL
    const secret = process.env.CONTACT_WEBHOOK_SECRET
    if (!endpoint || !secret) return reply(503, false)
    let url
    try {
      url = new URL(endpoint)
      if (url.protocol !== 'https:' || url.hostname !== 'script.google.com' ||
          !url.pathname.endsWith('/exec')) return reply(503, false)
    } catch {
      return reply(503, false)
    }

    if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
      return reply(415, false)
    }
    if (Number(request.headers.get('content-length')) > 16_384) return reply(413, false)

    try {
      const raw = await request.text()
      if (Buffer.byteLength(raw) > 16_384) return reply(413, false)
      let input
      try { input = JSON.parse(raw) } catch { return reply(400, false) }
      if (!input || typeof input !== 'object' || Array.isArray(input)) return reply(400, false)
      const values = {}
      for (const { name, required, maxLength } of contactFields) {
        const value = input[name] ?? ''
        if (typeof value !== 'string') return reply(400, false)
        const trimmed = value.trim()
        if ((required && !trimmed) || trimmed.length > maxLength) return reply(400, false)
        values[name] = trimmed
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return reply(400, false)

      const upstream = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret, ...values }),
        signal: AbortSignal.timeout(10000),
      })
      if (!upstream.ok) return reply(502, false)
      const result = await upstream.json()
      return result?.ok === true ? reply(200, true) : reply(502, false)
    } catch {
      return reply(502, false)
    }
  },
}
