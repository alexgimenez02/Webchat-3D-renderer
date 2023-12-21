import * as React from 'react'

import {
  ButtonsContainer,
  ModalText,
  ModalTitle,
  TextContainer,
} from '../modal/styles'
import { PrimaryButton, SecondaryButton } from '../shared-styles'

interface LeaveModalProps {
  handleLeaveClick: () => void
  handleStayClick: () => void
}

export const LeaveModal = ({
  handleLeaveClick,
  handleStayClick,
}: LeaveModalProps): React.ReactElement => {
  return (
    <>
      <TextContainer>
        <ModalTitle>Are you sure you want to leave?</ModalTitle>
        <ModalText>
          You will end the conversation and loose your chat history.
        </ModalText>
      </TextContainer>
      <ButtonsContainer>
        <SecondaryButton onClick={handleStayClick}>Stay</SecondaryButton>
        <PrimaryButton onClick={handleLeaveClick}>Leave chat</PrimaryButton>
      </ButtonsContainer>
    </>
  )
}
