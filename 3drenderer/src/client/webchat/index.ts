import './styles.scss'

import { WebchatApp, WebchatArgs, WebchatMessage } from '@botonic/react'

import { WELCOME_PAYLOAD } from '../../server/constants'
import ThreeScene from '../../server/three/three-scene'
import { CustomHeader } from './custom-header'
import { AttachmentsButton } from './custom-input-user/attachments-button'
import { EmojiPickerButton } from './custom-input-user/emoji-picker-button'
import { SendButton } from './custom-input-user/send-button'
import { CustomTrigger } from './custom-trigger'

declare global {
  interface Window {
    botonicOnInit: (app: WebchatApp) => void
    botonicOnOpen: (app: WebchatApp) => void
    botonicOnClose: (app: WebchatApp) => void
    botonicOnMessage: (app: WebchatApp, message: WebchatMessage) => void
  }
}

window.botonicOnInit = (app: WebchatApp) => {
  app.clearMessages()
  app.addUserPayload(WELCOME_PAYLOAD)
}
window.botonicOnOpen = (app: WebchatApp) => {
  return
}
window.botonicOnClose = (app: WebchatApp) => {
  return
}
window.botonicOnMessage = (app: WebchatApp, message: WebchatMessage) => {
  return
}

export const webchat: WebchatArgs = {
  onInit: app => {
    window.botonicOnInit(app)
  },
  onOpen: app => {
    window.botonicOnOpen(app)
  },
  onClose: app => {
    window.botonicOnClose(app)
  },
  onMessage: (app, message) => {
    window.botonicOnMessage(app, message)
  },
  theme: {
    mobileBreakpoint: 650,
    header: {
      custom: CustomHeader,
    },
    triggerButton: {
      custom: CustomTrigger,
    },
    style: {},
    brand: {},
    message: {
      customTypes: [ThreeScene],
      style: {},
      bot: {
        style: {},
        //@ts-ignore
        image: null,
      },
      user: {
        blobTick: false,
        style: {},
      },
    },
    button: {
      messageType: 'text',
    },
    userInput: {
      box: {
        placeholder: 'Write a reply...',
      },
      sendButton: {
        custom: SendButton,
      },
      attachments: {
        custom: AttachmentsButton,
      },
      emojiPicker: {
        custom: EmojiPickerButton,
      },
      menu: {
        darkBackground: true,
      },
      blockInputs: [
        {
          match: [/bastard/i],
          message: 'We cannot tolerate these kind of words.',
        },
      ],
    },
  },
}

function createFormatTimestamp() {
  const options = {
    hour12: true,
    hour: 'numeric',
    minute: 'numeric',
  }
  //@ts-ignore
  const timestamp = new Intl.DateTimeFormat('default', options)
    .format(new Date())
    .toString()
  let [hour, time] = timestamp.split(' ')
  if (time.includes('p')) {
    time = 'pm'
  } else time = 'am'
  return hour + ' ' + time
}
