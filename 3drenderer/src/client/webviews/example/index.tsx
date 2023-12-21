import { RequestContext } from '@botonic/react'
import React from 'react'
import { Provider } from 'react-redux'

import { BotSession } from '../../../server/types'
import { isWhatsApp } from '../../../server/utils/env-utils'
import { isMobile } from '../utils'
import BackgroundImage from './desktopBackground.png'
import { ExampleApp } from './example-app'
import { store } from './redux/store'
import { BackgroundDesktop } from './styles'

export const ExampleWebview = (): React.ReactElement => {
  const requestContext = React.useContext(RequestContext)
  const session = requestContext.session as BotSession
  const isWhatsAppDesktop = isWhatsApp(session) && !isMobile()

  return (
    <Provider store={store}>
      {isWhatsAppDesktop ? (
        <BackgroundDesktop>
          <ExampleApp isWhatsAppDesktop={isWhatsAppDesktop} />
          <img src={BackgroundImage} />
        </BackgroundDesktop>
      ) : (
        <ExampleApp isWhatsAppDesktop={isWhatsAppDesktop} />
      )}
    </Provider>
  )
}
