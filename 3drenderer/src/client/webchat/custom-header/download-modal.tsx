import { staticAsset } from '@botonic/react'
import * as React from 'react'

import checkImage from '../../assets/check-circle.svg'
import loadingImage from '../../assets/spinner-third.svg'
import warningImage from '../../assets/warning.svg'
import {
  ButtonsContainer,
  Image,
  ModalOnlyTitle,
  ModalText,
  SimpleModal,
  SpinningImage,
  TextContainer,
  TitleContainer,
} from '../modal/styles'
import { PrimaryButton, SecondaryButton } from '../shared-styles'
interface DownloadModalProps {
  isDownloading: boolean
  isSuccessful: boolean
  handleLeaveClick: () => void
  handleStayClick: () => void
}

export const DownloadModal = ({
  isDownloading,
  isSuccessful,
  handleLeaveClick: handleClickLeave,
  handleStayClick,
}: DownloadModalProps): React.ReactElement => {
  if (isDownloading) {
    return (
      <SimpleModal>
        <ModalOnlyTitle>Downloading chat transcript</ModalOnlyTitle>
        <SpinningImage src={staticAsset(loadingImage as string)} />
      </SimpleModal>
    )
  }
  if (isSuccessful) {
    return (
      <>
        <TitleContainer>
          <Image src={staticAsset(checkImage as string)} />
          <ModalOnlyTitle>Download successful!</ModalOnlyTitle>
        </TitleContainer>
        <ButtonsContainer isColumn={true}>
          <SecondaryButton onClick={handleClickLeave}>
            Leave Chat
          </SecondaryButton>
          <PrimaryButton onClick={handleStayClick}>
            Continue conversation
          </PrimaryButton>
        </ButtonsContainer>
      </>
    )
  }

  return (
    <>
      <TextContainer>
        <TitleContainer>
          <Image src={staticAsset(warningImage as string)} />
          <ModalOnlyTitle>Download failed!</ModalOnlyTitle>
        </TitleContainer>
        <ModalText>
          Unable to complete download. Please try again later.
        </ModalText>
      </TextContainer>
      <ButtonsContainer isColumn={true}>
        <SecondaryButton onClick={handleStayClick}>
          Continue conversation
        </SecondaryButton>
        <PrimaryButton onClick={handleClickLeave}>Close chat</PrimaryButton>
      </ButtonsContainer>
    </>
  )
}
