import { Session } from '@botonic/core'
import { DynamoDbOptions } from '@botonic/plugin-dynamodb'
import { Env } from '@botonic/plugin-dynamodb/lib/infrastructure/config'
import { BotonicPluginFlowBuilderOptions } from '@botonic/plugin-flow-builder/lib/cjs/types'

import { ClientConfig, clientConfig } from '../client/config'
import { context } from './domain/user-data'
import { trackEvent } from './tracking'
import { BotRequest, BotSession } from './types'
import { ENVIRONMENT, isProduction } from './utils/env-utils'

function getDynamoDbConfig(env: Env) {
  return {
    env: env,
    accessKeyId: 'AKIA4KRNA3BXHZOJOOUK',
    secretAccessKey: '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',
    region: 'eu-west-1',
  }
}

function getFlowBuilderConfig(
  env: ENVIRONMENT
): BotonicPluginFlowBuilderOptions {
  return {
    flowUrl: isProduction(env)
      ? 'https://api.ent0.flowbuilder.prod.hubtype.com/flow/latest'
      : 'https://api.ent0.flowbuilder.prod.hubtype.com/flow/draft',
    getLocale: (session: Session) => context(session as BotSession).locale,
    getAccessToken: () => 'token_flow_builder', // Used locally,
    trackEvent: async (request, eventName, args) => {
      //@ts-ignore
      await trackEvent(request as BotRequest, eventName, args)
    },
  }
}

interface Config extends ClientConfig {
  dynamoDb: DynamoDbOptions
  flowBuilder: BotonicPluginFlowBuilderOptions
}

export const CONFIG: Record<ENVIRONMENT, Config> = {
  [ENVIRONMENT.LOCAL]: {
    ...clientConfig[ENVIRONMENT.LOCAL],
    dynamoDb: getDynamoDbConfig(Env.DEV),
    flowBuilder: getFlowBuilderConfig(ENVIRONMENT.LOCAL),
  },
  [ENVIRONMENT.STAGING]: {
    ...clientConfig[ENVIRONMENT.STAGING],
    dynamoDb: getDynamoDbConfig(Env.DEV),
    flowBuilder: getFlowBuilderConfig(ENVIRONMENT.STAGING),
  },
  [ENVIRONMENT.PRODUCTION]: {
    ...clientConfig[ENVIRONMENT.PRODUCTION],
    dynamoDb: getDynamoDbConfig(Env.PRO),
    flowBuilder: getFlowBuilderConfig(ENVIRONMENT.PRODUCTION),
  },
}
