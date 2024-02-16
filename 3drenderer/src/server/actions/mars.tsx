import { Text } from '@botonic/react'
import * as React from 'react'

import textureSrc from '../three/objects/mars/color.jpg'
import ThreeScene from '../three/three-scene'
import { BotRequest } from '../types'

export class MarsAction extends React.Component {
  static botonicInit(request: BotRequest) {
    return
  }
  render() {
    return (
      <>
        <Text>This is render of Mars:</Text>
        <ThreeScene textureUrl={textureSrc} />
      </>
    )
  }
}
