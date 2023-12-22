import { Text } from '@botonic/react'
import * as React from 'react'
import { Suspense } from 'react'

import ThreeScene from '../three/three-scene'
import { BotRequest } from '../types'

export class CanvasAction extends React.Component {
  static botonicInit(request: BotRequest) {
    return
  }
  render() {
    return <ThreeScene />
  }
}
