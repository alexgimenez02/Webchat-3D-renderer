import { staticAsset } from '@botonic/react'
import React from 'react'

import { useOnClickOutside } from '../hooks/use-on-click-outside'
import { IntegrationOptions } from './index'
import { ContainerIntegrationMenu, IntegrationButton } from './styles'

interface IntegrationMenuProps {
  baseId: string
  integrations: IntegrationOptions[]
  onClickOutside: () => void
  show: boolean
}

export const IntegrationsMenu = ({
  baseId,
  integrations,
  onClickOutside,
  show,
}: IntegrationMenuProps) => {
  const menuRef = React.useRef<HTMLDivElement>(null)

  useOnClickOutside(show, baseId, () => onClickOutside(), menuRef)

  return (
    <ContainerIntegrationMenu ref={menuRef} id={`${baseId}-menu`}>
      {integrations.map((integration, index) => (
        <IntegrationButton
          key={`intgration-${index}`}
          id={`${baseId}-menu-button${index}`}
          isFirstElement={index === 0}
          isLastElement={index === integrations.length - 1}
          onClick={event => {
            event.stopPropagation()
            integration.onClick()
          }}
        >
          {integration.text}
          <img src={staticAsset(integration.image as string)} />
        </IntegrationButton>
      ))}
    </ContainerIntegrationMenu>
  )
}
