const senderAddress = 'contact@seanfree.dev'
const siteverifyUrl =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify'
// a full form is a few KB; anything far bigger isn't a real submission
const maxBodyBytes = 16_384

const limits = { company: 100, email: 254, message: 2000, name: 100 }

interface ContactPayload {
  company: string
  email: string
  message: string
  name: string
  turnstileToken: string
  website: string
}

type FieldErrors = Partial<Record<keyof typeof limits, string>>

const json = (body: unknown, status = 200, headers: HeadersInit = {}) =>
  Response.json(body, { headers, status })

const asString = (value: unknown) =>
  typeof value === 'string' ? value.trim() : ''

// newlines in a single-line field are a header injection attempt, not a typo
const singleLine = (value: string) => !/[\r\n]/.test(value)

const validate = ({ company, email, message, name }: ContactPayload) =>
  (Object.keys(limits) as (keyof typeof limits)[]).reduce<FieldErrors>(
    (acc, field) => {
      const value = { company, email, message, name }[field]

      if (field !== 'company' && !value) acc[field] = 'Required'
      else if (value.length > limits[field]) {
        acc[field] = `${limits[field]} characters max`
      } else if (field !== 'message' && !singleLine(value)) {
        acc[field] = 'Must be a single line'
      } else if (
        field === 'email' &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ) {
        acc[field] = 'Enter a valid email'
      }

      return acc
    },
    {},
  )

const verifyTurnstile = async (token: string, secret: string, ip: string) => {
  try {
    const response = await fetch(siteverifyUrl, {
      body: JSON.stringify({ remoteip: ip, response: token, secret }),
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
    })
    const result = (await response.json()) as {
      'error-codes'?: string[]
      success?: boolean
    }

    if (!result.success) {
      console.warn('turnstile rejected', result['error-codes'])
    }

    return result.success === true
  } catch (error) {
    console.error('turnstile verification failed', error)

    return false
  }
}

const parsePayload = async (request: Request) => {
  const text = await request.text()

  if (text.length > maxBodyBytes) return undefined

  try {
    const body = JSON.parse(text) as Record<string, unknown>

    return {
      company: asString(body.company),
      email: asString(body.email),
      message: asString(body.message),
      name: asString(body.name),
      turnstileToken: asString(body.turnstileToken),
      website: asString(body.website),
    } satisfies ContactPayload
  } catch {
    return undefined
  }
}

export const handleContact = async (request: Request, env: Env) => {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405, { Allow: 'POST' })
  }

  if (!request.headers.get('Content-Type')?.startsWith('application/json')) {
    return json({ error: 'Expected JSON' }, 415)
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown'
  const { success: withinLimit } = await env.CONTACT_RATE_LIMIT.limit({
    key: ip,
  })

  if (!withinLimit) return json({ error: 'Too many requests' }, 429)

  const payload = await parsePayload(request)

  if (!payload) return json({ error: 'Invalid request' }, 400)

  // pretend it worked so bots don't learn to leave the honeypot empty
  if (payload.website) return json({ ok: true })

  const errors = validate(payload)

  if (Object.keys(errors).length) return json({ errors }, 422)

  const human =
    payload.turnstileToken.length > 0 &&
    payload.turnstileToken.length <= 2048 &&
    (await verifyTurnstile(
      payload.turnstileToken,
      env.TURNSTILE_SECRET_KEY,
      ip,
    ))

  if (!human) return json({ error: 'Verification failed' }, 403)

  const { company, email, message, name } = payload

  try {
    await env.EMAIL.send({
      from: { email: senderAddress, name: 'seanfree.dev' },
      replyTo: { email, name },
      subject: `Contact: ${name}${company ? ` (${company})` : ''}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || '—'}`,
        '',
        message,
      ].join('\n'),
      to: env.CONTACT_TO,
    })
  } catch (error) {
    console.error('contact email failed', error)

    return json({ error: 'Could not send message' }, 502)
  }

  return json({ ok: true })
}
