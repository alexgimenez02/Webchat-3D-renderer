import { Session } from '@botonic/core'
import { DynamoDbOptions } from '@botonic/plugin-dynamodb'
import { Env } from '@botonic/plugin-dynamodb/lib/infrastructure/config'
import { BotonicPluginFlowBuilderOptions } from '@botonic/plugin-flow-builder/lib/cjs/types'

import { context } from './domain/user-data'
import { BotSession } from './types'
import { ENVIRONMENT } from './utils/env-utils'
import { PluginHubtypeBabelOptions } from '@botonic/plugin-hubtype-babel'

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
    getAccessToken: () => '39d5bebcab44f733c43ee08d0d8aa0', // Used locally,
  }
}

function getHubtypeBabelConfig(env: ENVIRONMENT): PluginHubtypeBabelOptions {
  return {
    projectId: '3e97a442-9a2c-4d7e-9dfe-29a4cd1d2162',
    authToken: 'UItIx6k69mLDfsFSm0KYmfDslCDvBW', // Used locally
  }
}

interface Config {
  dynamoDb: DynamoDbOptions
  BotonicPluginFlowBuilder: BotonicPluginFlowBuilderOptions
  hubtypeBabel: PluginHubtypeBabelOptions
}

export const CONFIG: Record<ENVIRONMENT, Config> = {
  [ENVIRONMENT.LOCAL]: {
    dynamoDb: getDynamoDbConfig(Env.DEV),
    BotonicPluginFlowBuilder: getFlowBuilderConfig(ENVIRONMENT.LOCAL),
    hubtypeBabel: getHubtypeBabelConfig(ENVIRONMENT.LOCAL),
  },
  [ENVIRONMENT.STAGING]: {
    dynamoDb: getDynamoDbConfig(Env.DEV),
    BotonicPluginFlowBuilder: getFlowBuilderConfig(ENVIRONMENT.STAGING),
    hubtypeBabel: getHubtypeBabelConfig(ENVIRONMENT.STAGING),
  },
  [ENVIRONMENT.PRODUCTION]: {
    dynamoDb: getDynamoDbConfig(Env.PRO),
    BotonicPluginFlowBuilder: getFlowBuilderConfig(ENVIRONMENT.PRODUCTION),
    hubtypeBabel: getHubtypeBabelConfig(ENVIRONMENT.PRODUCTION),
  },
}
