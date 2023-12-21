import { UserData } from './domain/user-data'
import { BotRequest } from './types'

type EventArgs = { [key: string]: any }

export async function trackEvent(
  request: BotRequest,
  eventName: string,
  args: EventArgs = {}
): Promise<void> {
  try {
    const trackPlugin = request.plugins.track
    const userId = request.session.user.id
    const botId = request.session.bot.id
    setArgs(request, args)
    await trackPlugin.track(botId, userId, eventName, args)
  } catch (e) {
    console.error('Resuming after track error', e)
  }
}

function setArgs(request: BotRequest, args: EventArgs): void {
  const userData = UserData.get(request.session)
  args.lang = userData.language
  args.store = userData.country
  args.provider = request.session.user.provider
}
