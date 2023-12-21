import { getBotonicApp, staticAsset } from '@botonic/react'
import * as React from 'react'

import { getEnvironment } from '../../../server/utils/env-utils'
import CommentSVG from '../../assets/comment.svg'
import WebchatIcon from '../../assets/Webchat.svg'
import WhatsappIcon from '../../assets/WhatsApp.svg'
import { clientConfig } from '../../config'
import TriggerButtonState from '../utils/custom-trigger-state'
import { IntegrationsMenu } from './integrations-menu'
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
    <p id={`${baseId}-p2`}>demos in different channels?</p>
  </div>
)

const urls = clientConfig[getEnvironment()].triggerButtonUrls

export interface IntegrationOptions {
  text: string
  image: any
  onClick: () => void
}

const integrations: IntegrationOptions[] = [
  // {
  //   text: 'Messenger',
  //   image: FacebookIcon,
  //   onClick: () => window.open(urls.facebook),
  // },
  {
    text: 'WhatsApp',
    image: WhatsappIcon,
    onClick: () => window.open(urls.whatsapp),
  },
  {
    text: 'Web chat',
    image: WebchatIcon,
    onClick: () => getBotonicApp().open(),
  },
]

export const CustomTrigger = (): React.ReactElement => {
  const triggerRef = React.useRef<HTMLDivElement>(null)
  let firstAnimationTimeout: NodeJS.Timeout
  const [showIntegrationMenu, setShowIntegrationMenu] = React.useState(false)

  const addHover = () => {
    if (!TriggerButtonState.firstAnimationShown) {
      TriggerButtonState.setFirstAnimationShown(true)
      clearTimeout(firstAnimationTimeout)
    }

    if (!showIntegrationMenu) {
      triggerRef.current?.classList.remove('no-hover')
      triggerRef.current?.classList.add('hover')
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

  React.useEffect(() => {
    if (showIntegrationMenu) {
      removeHover()
    }
  }, [showIntegrationMenu])

  const handleClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    removeHover()
    if (integrations?.length) {
      event.stopPropagation()
      setShowIntegrationMenu(!showIntegrationMenu)
    }
  }

  return (
    <Container>
      {showIntegrationMenu && integrations?.length ? (
        <IntegrationsMenu
          baseId={baseId}
          integrations={integrations}
          show={showIntegrationMenu}
          onClickOutside={() => setShowIntegrationMenu(!showIntegrationMenu)}
        />
      ) : null}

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
