import type { CompanionPresetSection } from '@companion-module/base'
import { ScenePresetId } from '../ids.js'
import type { SQManifest } from '../../manifest.js'
import type { TemplateValue } from './types.js'

export const ScenePresetSceneLocalVariableId = 'scene'

export function scenePresetsSection(): CompanionPresetSection<SQManifest> {
	const templateValues: TemplateValue[] = Array.from({ length: 5 }, (_, index) => ({
		value: index + 1,
	}))

	return {
		id: 'scene-preset-section',
		name: 'Scenes',
		description: 'Scene navigation and recall buttons',
		definitions: [
			{
				id: 'scene-navigation',
				name: 'Scene Navigation',
				type: 'simple',
				presets: [ScenePresetId.Next, ScenePresetId.Previous, ScenePresetId.Current],
			},
			{
				id: 'scene-recall',
				name: 'Recall Scene',
				presetId: ScenePresetId.Recall,
				type: 'template',
				templateVariableName: ScenePresetSceneLocalVariableId,
				templateValues,
			},
		],
		keywords: ['scene', 'recall', 'next', 'previous', 'current'],
	}
}
