import type { CompanionActionDefinitions } from '@companion-module/base'
import type { ZeroIndexed } from '../utils/indexed.js'
import type { Mixer } from '../mixer/mixer.js'
import { MMCActionId, type MMCActions, MMCActionsList, MMCActionsOptionId } from './schemas/mmc.js'

export function mmcActions(mixer: Mixer): CompanionActionDefinitions<MMCActions> {
	return {
		[MMCActionId.Action]: {
			name: 'Execute MMC Action',
			options: [
				{
					type: 'dropdown' as const,
					label: 'Action',
					id: MMCActionsOptionId,
					default: MMCActionsList.Play,
					choices: [
						{ id: MMCActionsList.Stop, label: 'Stop' },
						{ id: MMCActionsList.Play, label: 'Play' },
						{ id: MMCActionsList.DeferredPlay, label: 'Deferred Play' },
						{ id: MMCActionsList.FastForward, label: 'Fast Forward' },
						{ id: MMCActionsList.Rewind, label: 'Rewind' },
						{ id: MMCActionsList.RecordStrobe, label: 'Record Strobe' },
						{ id: MMCActionsList.RecordExit, label: 'Record Exit' },
						{ id: MMCActionsList.RecordPause, label: 'Record Pause' },
						{ id: MMCActionsList.Pause, label: 'Pause' },
						{ id: MMCActionsList.Eject, label: 'Eject' },
						{ id: MMCActionsList.Chase, label: 'Chase' },
						{ id: MMCActionsList.MMCReset, label: 'MMC Reset' },
					],
					minChoicesForSearch: 5,
				},
			],
			callback: async ({ options }) => {
				mixer.sendMMC(Number(options[MMCActionsOptionId]) as ZeroIndexed)
			},
		},
	}
}
