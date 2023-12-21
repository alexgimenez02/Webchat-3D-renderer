import { ENVIRONMENT } from '../server/utils/env-utils'

export interface ClientConfig {}

export const clientConfig: Record<ENVIRONMENT, ClientConfig> = {
  [ENVIRONMENT.LOCAL]: {},
  [ENVIRONMENT.STAGING]: {},
  [ENVIRONMENT.PRODUCTION]: {},
}
