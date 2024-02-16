import { Text } from '@botonic/react'
import * as React from 'react'

import textureSrc from '../three/objects/sun/color.png'
import ThreeScene from '../three/three-scene'
import { BotRequest } from '../types'

export class SunAction extends React.Component {
  static botonicInit(request: BotRequest) {
    return
  }
  render() {
    return (
      <>
        <Text>This is render of the Sun:</Text>
        <ThreeScene textureUrl={textureSrc} />
      </>
    )
  }
}
