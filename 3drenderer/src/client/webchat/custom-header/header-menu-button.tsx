import { WebchatContext } from '@botonic/react'
import * as React from 'react'

import { WELCOME_PAYLOAD } from '../../../server/constants'
import { MenuBarsSvg } from '../svgs/menu-bars-svg'
import { downloadTranscript } from './download-transcript'
import { HeaderMenu } from './header-menu'
import { ModalStatus } from './index'
import { HeaderButton } from './styles'

interface HeaderMenuButtonProps {
  setIsDownloading: (isDownloading: boolean) => void
  setIsSuccessfulDownload: (IsSuccessfulDownload: boolean) => void
  setModalStatus: (modalStatus: ModalStatus) => void
}

export const HeaderMenuButton = ({
  setIsDownloading,
  setIsSuccessfulDownload,
  setModalStatus,
}: HeaderMenuButtonProps) => {
  const contextWebchat = React.useContext(WebchatContext)
  const [isMenuOpen, setMenuOpen] = React.useState(false)

  const handleClicMenu = () => {
    setMenuOpen(!isMenuOpen)
  }

  const openLeaveChatModal = () => {
    setModalStatus(ModalStatus.LEAVE_CHAT)
  }

  const openDownloadModal = () => {
    setIsDownloading(true)
    setModalStatus(ModalStatus.DOWNLOAD_TRANSCRIPT)
    void downloadTranscript()
    setTimeout(() => {
      setIsSuccessfulDownload(true)
      setIsDownloading(false)
    }, 1000)
  }

  const handleStartOver = () => {
    contextWebchat.sendPayload(WELCOME_PAYLOAD)
  }

  const idBase = 'menu-header'

  return (
    <HeaderButton
      backgroundDark={isMenuOpen}
      id={`${idBase}-button`}
      onClick={handleClicMenu}
    >
      <MenuBarsSvg idBase={idBase} />
      {isMenuOpen && (
        <HeaderMenu
          handleClicMenu={handleClicMenu}
          isMenuOpen={isMenuOpen}
          openDownloadModal={openDownloadModal}
          openLeaveChatModal={openLeaveChatModal}
          startOver={handleStartOver}
        />
      )}
    </HeaderButton>
  )
}
