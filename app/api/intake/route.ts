import { createHmac } from 'node:crypto'
import { instruction, schema, parseDrafts } from '../../intake'

const reply = (error: string, status: number) =>
  Response.json({ error }, { status })

async function readText(req: Request) {
  if (!req.headers.get('content-type')?.startsWith('application/json')) {
    throw new Error('Invalid content type')
  }

  const reader = req.body?.getReader()

  if (!reader) {
    throw new Error('Empty request body')
  }

  const chunks: Uint8Array[] = []
  let length = 0

  while (true) {
    const { done, value } = await reader.read()

    if (done) break

    length += value.length

    if (length > 8192) {
      await reader.cancel()
      throw new Error('Request too large')
    }

    chunks.push(value)
  }

  const { text } = JSON.parse(
    Buffer.concat(chunks).toString()
  )

  if (
    typeof text !== 'string' ||
    text.trim().length < 8 ||
    text.length > 1200
  ) {
    throw new Error('Invalid description length')
  }

  return text.trim()
}

export async function POST(req: Request) {
  let text: string

  try {
    text = await readText(req)
  } catch {
    return reply('Enter 8–1,200 characters.', 400)
  }

  const {
    GEMINI_API_KEY: key,
    SUPABASE_URL: url,
    SUPABASE_SERVICE_ROLE_KEY: secret
  } = process.env

  if (!key || !url || !secret) {
    return reply('AI setup is incomplete.', 503)
  }

  const ip =
    process.env.VERCEL === '1'
      ? req.headers
          .get('x-vercel-forwarded-for')
          ?.split(',')[0]
          .trim()
      : 'local'

  const bucket = createHmac('sha256', secret)
    .update(ip || 'unknown')
    .digest('hex')

  try {
    // Supabase rate limiting and daily usage protection

    const quota = await fetch(
      url + '/rest/v1/rpc/reserve_intake',
      {
        method: 'POST',
        redirect: 'error',
        cache: 'no-store',

        headers: {
          apikey: secret,
          Authorization: 'Bearer ' + secret,
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          client_hash: bucket
        }),

        signal: AbortSignal.timeout(3000)
      }
    )

    if (!quota.ok) {
      console.error('Supabase Error:', quota.status)

      return reply(
        'Usage checks are unavailable.',
        503
      )
    }

    const allowed = await quota.json()

    if (allowed !== true) {
      return reply(
        'AI usage limit reached. Try later.',
        429
      )
    }

    // Gemini API request

    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/interactions',
      {
        method: 'POST',
        redirect: 'error',
        cache: 'no-store',

        signal: AbortSignal.timeout(30000),

        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': key,
          'Api-Revision': '2026-05-20'
        },

        body: JSON.stringify({
          model: 'gemini-4-hydrogen',
          store: false,

          input: instruction + JSON.stringify(text),

          generation_config: {
            max_output_tokens: 2048
          },

          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: schema
          }
        })
      }
    )

    // Gemini error handling

    if (!res.ok) {
      const details = await res.json().catch(() => null)

      console.error('Gemini API Error:', {
        status: res.status,
        reason: details?.error?.status,
        message: details?.error?.message
      })

      return reply(
        'Gemini could not process this description.',
        502
      )
    }

    // Read the Gemini response

    const data = await res.json()

    const blocks =
      data.steps
        ?.filter(
          (s: { type: string }) =>
            s.type === 'model_output'
        )
        .at(-1)?.content ?? data.outputs

    const raw =
      data.output_text ??
      blocks
        ?.filter(
          (b: { type: string }) =>
            b.type === 'text'
        )
        .map(
          (b: { text: string }) => b.text
        )
        .join('')

    if (!raw) {
      console.error('Gemini returned an empty response')

      return reply(
        'Gemini returned an empty response.',
        502
      )
    }

    // Validate the extracted workload

    const parsed = JSON.parse(raw)

    const drafts = parseDrafts(parsed)

    return Response.json({ drafts })

  } catch (error) {
    console.error('AI extraction failed:', {
      type:
        error instanceof Error
          ? error.name
          : 'Unknown error'
    })

    return reply(
      'AI timed out or returned an invalid workload.',
      502
    )
  }
}