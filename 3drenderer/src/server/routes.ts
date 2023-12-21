import { CanvasAction } from './actions/canvas'
import { BotRequest } from './types'

export function routes(request: BotRequest) {
  console.log('[User input]', request.input)
  return [
    {
      path: 'flow-builder-action',
      text: /.*/,
      payload: /.*/,
      action: CanvasAction,
    },
  ]
}
