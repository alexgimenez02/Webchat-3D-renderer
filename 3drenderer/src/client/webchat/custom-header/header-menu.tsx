import * as React from 'react'

import { useOnClickOutside } from '../hooks/use-on-click-outside'
import { ArrowRotateRightSvg } from '../svgs/arrow-rotate-right-svg'
import { FileArrowDown } from '../svgs/file-arrow-down-svg'
import { RightFromBracketSvg } from '../svgs/right-from-bracket-svg'
import { Floating, Item, Menu } from './styles'

interface HeaderMenuProps {
  openLeaveChatModal: () => void
  openDownloadModal: () => void
  startOver: () => void
  isMenuOpen: boolean
  handleClicMenu: () => void
}

export const HeaderMenu = ({
  openLeaveChatModal,
  openDownloadModal,
  startOver,
  isMenuOpen,
  handleClicMenu,
}: HeaderMenuProps) => {
  const menuOptions = [
    {
      title: 'Start over',
      svg: <ArrowRotateRightSvg />,
      onCLick: () => startOver(),
    },
    {
      title: 'Download transcript',
      svg: <FileArrowDown />,
      onCLick: () => openDownloadModal(),
    },
    {
      title: 'Leave chat',
      svg: <RightFromBracketSvg />,
      onCLick: () => openLeaveChatModal(),
    },
  ]

  const menuRef = React.useRef<HTMLInputElement>(null)

  useOnClickOutside(isMenuOpen, 'menu-header', () => handleClicMenu(), menuRef)

  return (
    <>
      <Floating>
        <Menu ref={menuRef}>
          {menuOptions.map((option, index) => (
            <Item onClick={option.onCLick} key={`header-menu-item-${index}`}>
              {option.svg}
              <p>{option.title}</p>
            </Item>
          ))}
        </Menu>
      </Floating>
    </>
  )
}
