import BotonicPluginDynamoDB from '@botonic/plugin-dynamodb'
import { default as FlowBuilderTypes } from '@botonic/plugin-flow-builder'

export type BotPlugins = {
  BotonicPluginFlowBuilder: FlowBuilderTypes
  track: BotonicPluginDynamoDB
}
