const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export default async (request) => {
  if (request.method !== 'POST') {
    return Response.json({ success: false, message: 'Method not allowed.' }, { status: 405 })
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return Response.json({ success: false, message: 'Invalid request data.' }, { status: 400 })
  }

  const accessKey = process.env.VITE_WEB3FORMS_ACCESS_KEY || process.env.WEB3FORMS_ACCESS_KEY
  if (!accessKey) {
    return Response.json(
      { success: false, message: 'The contact service is not configured for this deployment.' },
      { status: 503 },
    )
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...payload, access_key: accessKey }),
  })

  let result
  try {
    result = await response.json()
  } catch {
    return Response.json(
      { success: false, message: 'Web3Forms returned an unexpected response.' },
      { status: 502 },
    )
  }

  return Response.json(result, { status: response.ok ? response.status : 502 })
}
