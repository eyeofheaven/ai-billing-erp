import { publicEnv } from '@/lib/env'
import { ApiClientError } from './errors'
import type { ApiErrorPayload, ApiResponse, QueryParams } from './types'

const DEFAULT_TIMEOUT_MS = 15000

interface ApiFetchOptions extends Omit<RequestInit, 'body'> {
  body?: BodyInit | Record<string, unknown> | null
  params?: QueryParams
  timeoutMs?: number
  baseUrl?: string
}

function appendParams(url: URL, params?: QueryParams) {
  if (!params) return

  Object.entries(params).forEach(([key, value]) => {
    if (value === null || value === undefined) return

    if (Array.isArray(value)) {
      value.forEach((entry) => url.searchParams.append(key, String(entry)))
      return
    }

    url.searchParams.set(key, String(value))
  })
}

function createUrl(path: string, baseUrl: string, params?: QueryParams) {
  const fallbackOrigin =
    typeof window === 'undefined' ? 'http://localhost:3000' : window.location.origin
  const url = new URL(path, baseUrl || fallbackOrigin)
  appendParams(url, params)
  return url.toString()
}

async function parseJson(response: Response) {
  const text = await response.text()
  if (!text) return null

  try {
    return JSON.parse(text) as unknown
  } catch {
    return null
  }
}

function createFallbackError(status: number, message: string, requestId?: string): ApiErrorPayload {
  return {
    code: status >= 500 ? 'INTERNAL_ERROR' : 'BAD_REQUEST',
    message,
    requestId,
  }
}

function isApiResponse<T>(value: unknown): value is ApiResponse<T> {
  return typeof value === 'object' && value !== null && 'success' in value
}

function createBody(body: ApiFetchOptions['body']) {
  if (!body || body instanceof FormData || body instanceof Blob || typeof body === 'string') {
    return body ?? undefined
  }

  return JSON.stringify(body)
}

function createHeaders(headers: HeadersInit | undefined, body: ApiFetchOptions['body']) {
  const nextHeaders = new Headers(headers)
  nextHeaders.set('Accept', 'application/json')

  if (body && !(body instanceof FormData) && !(body instanceof Blob) && typeof body !== 'string') {
    nextHeaders.set('Content-Type', 'application/json')
  }

  return nextHeaders
}

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const {
    baseUrl = publicEnv.NEXT_PUBLIC_API_URL,
    body,
    params,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal,
    headers,
    ...init
  } = options

  const controller = new AbortController()
  const timeout = globalThis.setTimeout(() => controller.abort(), timeoutMs)

  signal?.addEventListener('abort', () => controller.abort(), { once: true })

  try {
    const response = await fetch(createUrl(path, baseUrl, params), {
      cache: 'no-store',
      ...init,
      body: createBody(body),
      headers: createHeaders(headers, body),
      signal: controller.signal,
    })
    const requestId = response.headers.get('x-request-id') ?? undefined
    const parsed = await parseJson(response)

    if (!response.ok) {
      const payload =
        isApiResponse<T>(parsed) && !parsed.success
          ? parsed.error
          : createFallbackError(response.status, response.statusText || 'Request failed', requestId)

      throw new ApiClientError(response.status, { ...payload, requestId: payload.requestId ?? requestId })
    }

    if (isApiResponse<T>(parsed)) {
      if (!parsed.success) {
        throw new ApiClientError(response.status, parsed.error)
      }

      return parsed.data
    }

    return parsed as T
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiClientError(408, {
        code: 'SERVICE_UNAVAILABLE',
        message: 'Request timed out',
      })
    }

    throw new ApiClientError(0, {
      code: 'SERVICE_UNAVAILABLE',
      message: error instanceof Error ? error.message : 'Network request failed',
    })
  } finally {
    globalThis.clearTimeout(timeout)
  }
}
