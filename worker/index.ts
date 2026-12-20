export default {
  async fetch(request, env) {
    const key = new URL(request.url).pathname.replace(/^\/files\//, '')
    const object = await env.FILES.get(key)

    if (!object) return new Response('Not found', { status: 404 })

    const headers = new Headers()
    object.writeHttpMetadata(headers)
    headers.set('etag', object.httpEtag)

    return new Response(object.body, { headers })
  },
} satisfies ExportedHandler<Env>
