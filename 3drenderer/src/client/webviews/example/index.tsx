import { RequestContext } from '@botonic/react'
import React from 'react'
import { Provider } from 'react-redux'

import BackgroundImage from './desktopBackground.png'
import { ExampleApp } from './example-app'
import { store } from './redux/store'
import { BackgroundDesktop } from './styles'

export const ExampleWebview = (): React.ReactElement => {
  const requestContext = React.useContext(RequestContext)
  const isWhatsAppDesktop = false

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
