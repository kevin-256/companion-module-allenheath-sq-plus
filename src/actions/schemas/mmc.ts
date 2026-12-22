import type { Equal, Expect } from 'type-testing'

/** Action IDs for all actions that change the mixer's current scene. */
export const MMCActionId = {
	Action: 'mmcAction',
} as const

export type MMCActionId = (typeof MMCActionId)[keyof typeof MMCActionId]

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

export type MMCActionsFromList = (typeof MMCActionsList)[keyof typeof MMCActionsList]

export const MMCActionsOptionId = 'action-option'

/** Scene-related actions. */
export type MMCActions = {
	[MMCActionId.Action]: {
		options: {
			[MMCActionsOptionId]: MMCActionsFromList
		}
	}
}

type assert_AllSceneActionsAccountedFor = Expect<Equal<keyof MMCActions, MMCActionId>>
