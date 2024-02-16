import { Text } from '@botonic/react'
import * as React from 'react'

import textureSrc from '../three/objects/fox/Fox.glb'
import ThreeScene from '../three/three-scene'
import { BotRequest } from '../types'

export class EarthAction extends React.Component {
  static botonicInit(request: BotRequest) {
    return
  }
  render() {
    return (
      <>
        <Text>This is render of Earth:</Text>
        <ThreeScene url={textureSrc} />
        <Text>
          You can control the object with the mouse by left clicking and moving
          it
        </Text>
      </>
    )
  }
}
