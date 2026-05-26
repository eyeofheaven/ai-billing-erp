import { z } from 'zod'

const optionalUrl = z.string().url().optional().or(z.literal(''))

export const publicEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: optionalUrl.default(''),
})

export const serverEnvSchema = publicEnvSchema.extend({
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
  REDIS_URL: optionalUrl,
  AI_SERVICE_URL: optionalUrl,
})

export type PublicEnv = z.infer<typeof publicEnvSchema>
export type ServerEnv = z.infer<typeof serverEnvSchema>

export const publicEnv = publicEnvSchema.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
})

export function validateServerEnv(env: NodeJS.ProcessEnv = process.env): ServerEnv {
  return serverEnvSchema.parse(env)
}

export function getServerEnvValidation(env: NodeJS.ProcessEnv = process.env) {
  return serverEnvSchema.safeParse(env)
}
