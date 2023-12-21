import { Text } from '@botonic/react'
import * as React from 'react'

import { BotRequest } from '../types'

export class CanvasAction extends React.Component {
  static botonicInit(request: BotRequest) {
    return
  }
  render() {
    return <Text>Hello world!</Text>
  }
}
