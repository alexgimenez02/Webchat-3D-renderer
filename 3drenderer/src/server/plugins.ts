import core from '@botonic/core'
import * as track from '@botonic/plugin-dynamodb'

import { CONFIG } from './config'
import { getEnvironment } from './utils/env-utils'

const config = CONFIG[getEnvironment()]

export const plugins: core.PluginConfig<any>[] = [
  {
    id: 'hubtypeBabel',
    resolve: require('@botonic/plugin-hubtype-babel'),
    options: config.hubtypeBabel,
  },
  {
    id: 'BotonicPluginFlowBuilder',
    resolve: require('@botonic/plugin-flow-builder'),
    options: config.BotonicPluginFlowBuilder,
  },
  {
    id: 'track',
    resolve: track,
    options: config.dynamoDb,
  },
]
