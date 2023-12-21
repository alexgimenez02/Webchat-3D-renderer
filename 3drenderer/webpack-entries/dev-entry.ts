import { DevApp } from '@botonic/react'

import { config } from '../src'
import { locales } from '../src/server/locales'
import { plugins } from '../src/server/plugins'
import { routes } from '../src/server/routes'
import { webchat } from '../src/client/webchat'

export const app = new DevApp({
  routes,
  locales,
  plugins,
  ...webchat,
  ...config,
})
