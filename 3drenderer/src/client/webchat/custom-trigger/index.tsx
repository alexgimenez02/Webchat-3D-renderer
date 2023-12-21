import { getBotonicApp, staticAsset } from '@botonic/react'
import * as React from 'react'

import CommentSVG from '../../assets/comment.svg'
import TriggerButtonState from '../utils/custom-trigger-state'
import {
  AnimatedText,
  Container,
  ContainerTriggerButton,
  TriggerButtonImage,
} from './styles'

const baseId = 'botonic-trigger'

const triggerButtonText = (
  <div id={`${baseId}-text`}>
    <p id={`${baseId}-p1`}>Do you want to see some</p>
    <p id={`${baseId}-p2`}>3D renders?</p>
  </div>
)

export interface IntegrationOptions {
  text: string
  image: any
  onClick: () => void
}

export const CustomTrigger = (): React.ReactElement => {
  const triggerRef = React.useRef<HTMLDivElement>(null)
  let firstAnimationTimeout: NodeJS.Timeout

  const addHover = () => {
    if (!TriggerButtonState.firstAnimationShown) {
      TriggerButtonState.setFirstAnimationShown(true)
      clearTimeout(firstAnimationTimeout)
    }
  }
  const removeHover = () => {
    triggerRef.current?.classList.remove('hover')
    triggerRef.current?.classList.add('no-hover')
  }

  React.useEffect(() => {
    firstAnimationTimeout = setTimeout(() => {
      if (!TriggerButtonState.firstAnimationShown) {
        triggerRef.current?.dispatchEvent(
          new Event('mouseover', { bubbles: true })
        )
        TriggerButtonState.setFirstAnimationShown(true)
        setTimeout(() => {
          removeHover()
        }, 8000)
      }
    }, 6000)
  }, [])

  const handleClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    removeHover()
    event.stopPropagation()
    getBotonicApp().open()
  }

  return (
    <Container>
      <ContainerTriggerButton
        id={`${baseId}-button`}
        onMouseOver={addHover}
        onMouseLeave={removeHover}
        className='no-hover'
        ref={triggerRef}
        onClick={event => handleClick(event)}
      >
        <TriggerButtonImage
          id={`${baseId}-image`}
          src={staticAsset(CommentSVG as string)}
        />
        {<AnimatedText>{triggerButtonText}</AnimatedText>}
      </ContainerTriggerButton>
    </Container>
  )
}
