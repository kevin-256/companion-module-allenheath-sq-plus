import type { CompanionPresetDefinitions, ExpressionOrValue } from '@companion-module/base'
import type { SQManifest } from '../../manifest.js'
import { White, Black } from '../../utils/colors.js'
import { ScenePresetId } from '../ids.js'
import { SceneActionId, SceneAdjustOptionId, SceneNumberOptionId } from '../../actions/schemas/scene.js'

export const ScenePresetSceneLocalVariableId = 'scene'

const NextSceneOption = {
	isExpression: false,
	value: 1,
} satisfies ExpressionOrValue<number>

const PreviousSceneOption = {
	isExpression: false,
	value: -1,
} satisfies ExpressionOrValue<number>

const RecallSceneOption = {
	isExpression: true,
	value: `$(local:${ScenePresetSceneLocalVariableId})`,
} satisfies ExpressionOrValue<number>

export function scenePresets(): CompanionPresetDefinitions<SQManifest> {
	return {
		[ScenePresetId.Next]: {
			type: 'simple',
			name: 'Next Scene',
			style: {
				text: 'NEXT SCENE',
				size: 'auto',
				color: White,
				bgcolor: Black,
			},
			steps: [
				{
					down: [
						{
							actionId: SceneActionId.SceneStep,
							options: {
								[SceneAdjustOptionId]: NextSceneOption,
							},
						},
					],
					up: [],
				},
			],
			feedbacks: [],
		},

		[ScenePresetId.Previous]: {
			type: 'simple',
			name: 'Previous Scene',
			style: {
				text: 'PREVIOUS SCENE',
				size: 'auto',
				color: White,
				bgcolor: Black,
			},
			steps: [
				{
					down: [
						{
							actionId: SceneActionId.SceneStep,
							options: {
								[SceneAdjustOptionId]: PreviousSceneOption,
							},
						},
					],
					up: [],
				},
			],
			feedbacks: [],
		},

		[ScenePresetId.Recall]: {
			type: 'simple',
			name: 'Recall Scene',
			style: {
				text: `Recall $(local:${ScenePresetSceneLocalVariableId})`,
				size: 'auto',
				color: White,
				bgcolor: Black,
			},
			steps: [
				{
					down: [
						{
							actionId: SceneActionId.SceneRecall,
							options: {
								[SceneNumberOptionId]: RecallSceneOption,
							},
						},
					],
					up: [],
				},
			],
			feedbacks: [],
			localVariables: [
				{
					variableName: ScenePresetSceneLocalVariableId,
					variableType: 'simple',
					startupValue: {
						isExpression: false,
						value: '1',
					},
				},
			],
		},

		[ScenePresetId.Current]: {
			type: 'simple',
			name: 'Current Scene',
			style: {
				text: '$(SQ:currentScene)',
				size: 'auto',
				color: White,
				bgcolor: Black,
			},
			steps: [],
			feedbacks: [],
		},
	}
}
