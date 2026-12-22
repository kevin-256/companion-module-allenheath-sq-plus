import type { CompanionPresetSection } from '@companion-module/base'
import { MMCPresetId } from '../ids.js'
import type { SQManifest } from '../../manifest.js'

export function mmcPresetsSection(): CompanionPresetSection<SQManifest> {
	return {
		id: 'mmc-preset-section',
		name: 'Midi Machine Control (MMC)',
		description: 'MMC commands',
		definitions: [
			{
				id: 'mmc-action',
				name: 'MMC Actions',
				type: 'simple',
				presets: Object.values(MMCPresetId),
			},
		],
		keywords: ['mmc', 'stop', 'play', 'forward', 'rewind', 'pause', 'eject', 'chase', 'reset'],
	}
}
