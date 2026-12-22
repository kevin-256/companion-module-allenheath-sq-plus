import type { CompanionPresetSection } from '@companion-module/base'
import type { SQManifest } from '../manifest.js'
import type { Model } from '../mixer/model.js'
import { mutePresetsSection } from './structure/mutes.js'
import { muteWithLevelSections } from './structure/mute-with-level.js'
import { talkbackPresetsSection } from './structure/talkback.js'
import { scenePresetsSection } from './structure/scene.js'
import { mmcPresetsSection } from './structure/mmc.js'

export function getPresetsStructure(model: Model): CompanionPresetSection<SQManifest>[] {
	return [
		// force onto separate lines
		mmcPresetsSection(),
		scenePresetsSection(),
		mutePresetsSection(model),
		...muteWithLevelSections(model),
		talkbackPresetsSection(model),
	]
}
