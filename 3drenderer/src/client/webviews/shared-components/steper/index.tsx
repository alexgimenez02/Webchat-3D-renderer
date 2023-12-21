import React from 'react'

import { steps } from '../../example/components/steps'
import { SteperContainer, StepItem } from './styles'

interface SteperProps {
  numStep: number
}
export const Steper = ({ numStep }: SteperProps) => {
  return (
    <SteperContainer>
      {steps.map((_step, index) => (
        <StepItem key={`steper-${index}`} next={index > numStep} />
      ))}
    </SteperContainer>
  )
}
