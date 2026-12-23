import { handleContact } from './contact'

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)

    if (pathname === '/api/contact') return handleContact(request, env)

    let key: string

    try {
      key = decodeURIComponent(pathname.slice(1))
    } catch {
      return new Response(null, { status: 400 })
    }

    // only serve the public prefixes, never arbitrary bucket keys
    if (!/^(documents|images)\//.test(key)) {
      return new Response('Not found', { status: 404 })
    }

    const object = await env.FILES.get(key, { onlyIf: request.headers })

    if (!object) return new Response('Not found', { status: 404 })

    const headers = new Headers()
    object.writeHttpMetadata(headers)
    headers.set('Cache-Control', 'public, max-age=3600')
    headers.set('ETag', object.httpEtag)
    headers.set('X-Content-Type-Options', 'nosniff')

    if (!('body' in object)) return new Response(null, { headers, status: 304 })

    return new Response(object.body, { headers })
  },
} satisfies ExportedHandler<Env>
