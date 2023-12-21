import BotonicDesk, { Agent, CmsDesk, Desk } from '@hubtype/module-desk'

export function mockModuleDesk(isDeskOpen: boolean, agentAvailable = true) {
  const queue = { id: '01', name: 'test', isOpen: isDeskOpen }
  const agent = agentAvailable ? getTestAgent() : undefined

  ;(Desk as unknown as jest.MockInstance<any, any>).mockImplementation(() => {
    return {
      getQueueById: () => {
        return queue
      },
      getQueueByName: () => {
        return queue
      },
      getAssignedAgentByQueue: () => {
        return agent
      },
    }
  })
  ;(CmsDesk as unknown as jest.MockInstance<any, any>).mockImplementation(
    () => {
      return {
        getQueueById: () => {
          return queue
        },
        getQueueByName: () => {
          return queue
        },
        getAssignedAgentByQueue: () => {
          return agent
        },
      }
    }
  )
  const mockedGetDesk = jest.fn(() => new CmsDesk(new Desk()))

  //@ts-ignore
  BotonicDesk.getDesk = mockedGetDesk
}
function getTestAgent(): Agent {
  return {
    id: '1',
    email: 'agent@test.com',
    username: 'agent1',
    first_name: 'agent',
    last_name: '01',
    status: 'status_available',
  }
}
