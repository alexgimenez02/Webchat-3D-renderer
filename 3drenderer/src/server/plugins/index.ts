import BotonicPluginDynamoDB from '@botonic/plugin-dynamodb'
import { default as FlowBuilderTypes } from '@botonic/plugin-flow-builder'
import BotonicPluginHubtypeBabel from '@botonic/plugin-hubtype-babel'

export type BotPlugins = {
  BotonicPluginFlowBuilder: FlowBuilderTypes
  track: BotonicPluginDynamoDB
  hubtypeBabel: BotonicPluginHubtypeBabel
}
