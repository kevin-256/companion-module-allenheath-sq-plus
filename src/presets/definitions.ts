import type { CompanionPresetDefinitions } from '@companion-module/base'
import { getTalkbackChannel } from '../config.js'
import { mutePresets } from './definitions/mutes.js'
import { muteWithLevelPresets } from './definitions/mute-with-level.js'
import { talkbackPresets } from './definitions/talkback.js'
import type { sqInstance } from '../instance.js'
import type { SQManifest } from '../manifest.js'
import type { Model } from '../mixer/model.js'
import { scenePresets } from './definitions/scene.js'
import { mmcPresets } from './definitions/mmc.js'

export function getPresetDefinitions(instance: sqInstance, model: Model): CompanionPresetDefinitions<SQManifest> {
	return {
		...mmcPresets(),
		...scenePresets(),
		...mutePresets(),
		...muteWithLevelPresets(model),
		...talkbackPresets(getTalkbackChannel(instance.config)),
	}
}
