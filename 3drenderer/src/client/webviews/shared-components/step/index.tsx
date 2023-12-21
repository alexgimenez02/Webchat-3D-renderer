import * as React from 'react'

import { Steper } from '../steper'
import { ScrollContainer, StepContainer, StepTitle } from './styles'

interface StepProps {
  children: React.ReactElement
  numStep: number
  title: string
}

export const Step = ({
  children,
  numStep,
  title,
}: StepProps): React.ReactElement => {
  return (
    <StepContainer>
      <Steper numStep={numStep} />
      <ScrollContainer>
        <StepTitle>{title}</StepTitle>
        {children}
      </ScrollContainer>
    </StepContainer>
  )
}
