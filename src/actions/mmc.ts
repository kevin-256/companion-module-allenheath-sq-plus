import type { CompanionActionDefinitions } from '@companion-module/base'
import type { ZeroIndexed } from '../utils/indexed.js'
import type { Mixer } from '../mixer/mixer.js'

export const MMCActionId = {
	Action: 'mmcAction',
} as const

export const MMCActionsList = {
	Stop: 0x01,
	Play: 0x02,
	DeferredPlay: 0x03,
	FastForward: 0x04,
	Rewind: 0x05,
	RecordStrobe: 0x06,
	RecordExit: 0x07,
	RecordPause: 0x08,
	Pause: 0x09,
	Eject: 0x0a,
	Chase: 0x0b,
	MMCReset: 0x0d,
} as const

export type MMCActions = (typeof MMCActionsList)[keyof typeof MMCActionsList]

export function mmcActions(mixer: Mixer): CompanionActionDefinitions {
	return {
		[MMCActionId.Action]: {
			name: 'Execute MMC Action',
			options: [
				{
					type: 'dropdown' as const,
					label: 'Action',
					id: 'action',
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
				mixer.sendMMC(Number(options.action) as ZeroIndexed)
			},
		},
	}
}
