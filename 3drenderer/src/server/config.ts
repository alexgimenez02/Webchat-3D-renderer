import { Session } from '@botonic/core'
import { DynamoDbOptions } from '@botonic/plugin-dynamodb'
import { Env } from '@botonic/plugin-dynamodb/lib/infrastructure/config'
import { BotonicPluginFlowBuilderOptions } from '@botonic/plugin-flow-builder/lib/cjs/types'

import { context } from './domain/user-data'
import { BotSession } from './types'
import { ENVIRONMENT } from './utils/env-utils'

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
    flowUrl: 'https://api.ent0.flowbuilder.prod.hubtype.com/flow/latest',
    getLocale: (session: Session) => context(session as BotSession).locale,
    getAccessToken: () => '7c36fb85036c2130ce3d0b3574e1e2', // Used locally,
  }
}

interface Config {
  dynamoDb: DynamoDbOptions
  BotonicPluginFlowBuilder: BotonicPluginFlowBuilderOptions
}

export const CONFIG: Record<ENVIRONMENT, Config> = {
  [ENVIRONMENT.LOCAL]: {
    dynamoDb: getDynamoDbConfig(Env.DEV),
    BotonicPluginFlowBuilder: getFlowBuilderConfig(ENVIRONMENT.LOCAL),
  },
  [ENVIRONMENT.STAGING]: {
    dynamoDb: getDynamoDbConfig(Env.DEV),
    BotonicPluginFlowBuilder: getFlowBuilderConfig(ENVIRONMENT.STAGING),
  },
  [ENVIRONMENT.PRODUCTION]: {
    dynamoDb: getDynamoDbConfig(Env.PRO),
    BotonicPluginFlowBuilder: getFlowBuilderConfig(ENVIRONMENT.PRODUCTION),
  },
}
