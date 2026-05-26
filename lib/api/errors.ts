import type { ApiErrorPayload } from './types'

export class ApiClientError extends Error {
  readonly status: number
  readonly code: ApiErrorPayload['code']
  readonly details?: unknown
  readonly requestId?: string

  constructor(status: number, payload: ApiErrorPayload) {
    super(payload.message)
    this.name = 'ApiClientError'
    this.status = status
    this.code = payload.code
    this.details = payload.details
    this.requestId = payload.requestId
  }
}

export function isApiClientError(error: unknown): error is ApiClientError {
  return error instanceof ApiClientError
}
