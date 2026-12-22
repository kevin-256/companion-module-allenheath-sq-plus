import type { CompanionPresetDefinitions } from '@companion-module/base'
import type { SQManifest } from '../../manifest.js'
import { Black, White } from '../../utils/colors.js'
import { MMCPresetId } from '../ids.js'
import { MMCActionId, MMCActionsList, MMCActionsOptionId } from '../../actions/schemas/mmc.js'
import { Icons } from '../icons.js'

export function mmcPresets(): CompanionPresetDefinitions<SQManifest> {
	const actionsWithIcons = [
		{ id: MMCPresetId.Play, name: 'MMC Play', icon: Icons.PLAY, option: MMCActionsList.Play },
		{ id: MMCPresetId.Stop, name: 'MMC Stop', icon: Icons.STOP, option: MMCActionsList.Stop },
		{ id: MMCPresetId.Pause, name: 'MMC Pause', icon: Icons.PAUSE, option: MMCActionsList.Pause },
		{
			id: MMCPresetId.FastForward,
			name: 'MMC Fast Forward',
			icon: Icons.FAST_FORWARD,
			option: MMCActionsList.FastForward,
		},
		{ id: MMCPresetId.Rewind, name: 'MMC Rewind', icon: Icons.REWIND, option: MMCActionsList.Rewind },
		{ id: MMCPresetId.Eject, name: 'MMC Eject', icon: Icons.EJECT, option: MMCActionsList.Eject },
		{ id: MMCPresetId.MMCReset, name: 'MMC RESET', icon: Icons.RESET, option: MMCActionsList.MMCReset },
	]
	const actionsWithoutIcons = [
		{
			id: MMCPresetId.DeferredPlay,
			name: 'MMC Deferred Play',
			label: 'Deferred Play',
			option: MMCActionsList.DeferredPlay,
		},
		{
			id: MMCPresetId.RecordStrobe,
			name: 'MMC Record Strobe',
			label: 'Record Strobe',
			option: MMCActionsList.RecordStrobe,
		},
		{ id: MMCPresetId.RecordExit, name: 'MMC Record Exit', label: 'Record Exit', option: MMCActionsList.RecordExit },
		{
			id: MMCPresetId.RecordPause,
			name: 'MMC Record Pause',
			label: 'Record Pause',
			option: MMCActionsList.RecordPause,
		},
		{ id: MMCPresetId.Chase, name: 'MMC Chase', label: 'Chase', option: MMCActionsList.Chase },
	]

	const presets: CompanionPresetDefinitions<SQManifest> = {}

	actionsWithIcons.forEach((action) => {
		presets[action.id] = {
			type: 'simple',
			name: action.name,
			style: {
				text: '',
				size: 'auto',
				color: Black,
				bgcolor: Black,
				png64: action.icon,
				pngalignment: 'center:center',
			},
			steps: [
				{
					down: [
						{
							actionId: MMCActionId.Action,
							options: {
								[MMCActionsOptionId]: action.option,
							},
						},
					],
					up: [],
				},
			],
			feedbacks: [],
		}
	})

	actionsWithoutIcons.forEach((action) => {
		presets[action.id] = {
			type: 'simple',
			name: action.name,
			style: {
				text: action.label,
				size: 'auto',
				color: White,
				bgcolor: Black,
			},
			steps: [
				{
					down: [
						{
							actionId: MMCActionId.Action,
							options: {
								[MMCActionsOptionId]: action.option,
							},
						},
					],
					up: [],
				},
			],
			feedbacks: [],
		}
	})

	return presets
}
