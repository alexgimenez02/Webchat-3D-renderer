import { FlowBuilderMultichannelAction } from '@botonic/plugin-flow-builder'

import { EarthAction } from './actions/earth'
import { MarsAction } from './actions/mars'
import { MoonAction } from './actions/moon'
import { SunAction } from './actions/sun'
import { BotRequest } from './types'

export function routes(request: BotRequest) {
  console.log('[User input]', request.input)
  return [
    {
      path: 'earth-render-action',
      payload: 'earth-render',
      action: EarthAction,
    },
    {
      path: 'mars-render-action',
      payload: 'mars-render',
      action: MarsAction,
    },
    {
      path: 'moon-render-action',
      payload: 'moon-render',
      action: MoonAction,
    },
    {
      path: 'sun-render-action',
      payload: 'sun-render',
      action: SunAction,
    },
    {
      path: 'flow-builder-action',
      text: /.*/,
      payload: /.*/,
      action: FlowBuilderMultichannelAction,
    },
  ]
}
