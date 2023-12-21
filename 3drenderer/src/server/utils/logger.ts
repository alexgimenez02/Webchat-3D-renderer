import { isProduction } from './env-utils'

export function log(...args: unknown[]) {
  if (!isProduction()) {
    console.log(...args)
  }
}
