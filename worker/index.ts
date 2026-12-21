import { handleContact } from './contact'

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)

    if (pathname === '/api/contact') return handleContact(request, env)

    const key = decodeURIComponent(pathname.slice(1))

    // only serve the public prefixes, never arbitrary bucket keys
    if (!/^(documents|images)\//.test(key)) {
      return new Response('Not found', { status: 404 })
    }

    const object = await env.FILES.get(key)

    if (!object) return new Response('Not found', { status: 404 })

    const headers = new Headers()
    object.writeHttpMetadata(headers)
    headers.set('etag', object.httpEtag)

    return new Response(object.body, { headers })
  },
} satisfies ExportedHandler<Env>
