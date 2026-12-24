let turnstileScript: Promise<void> | undefined

export const loadTurnstile = async () => {
  turnstileScript ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')

    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.addEventListener('load', () => resolve())
    script.addEventListener('error', () => {
      turnstileScript = undefined
      script.remove()

      reject(new Error('Turnstile failed to load'))
    })

    document.head.append(script)
  })

  await turnstileScript
}
