import { FlowBuilderMultichannelAction } from '@botonic/plugin-flow-builder'

import { BotInfoBackdoorAction } from './actions/bot-info-backdoor'
import { BACKDOOR_COMMANDS } from './constants'
import { BotRequest } from './types'

export function routes(request: BotRequest) {
  console.log('[User input]', request.input)
  return [
    {
      path: 'bot-version-backdoor',
      text: BACKDOOR_COMMANDS.BOT_VERSION,
      action: BotInfoBackdoorAction,
    },
    {
      path: 'flow-builder-action',
      text: /.*/,
      payload: /.*/,
      action: FlowBuilderMultichannelAction,
    },
  ]
}
