import { WebviewApp } from '@botonic/react'

import { webviews } from '../src/client/webviews'
import { locales } from '../src/server/locales'

export const app = new WebviewApp({ webviews, locales })
