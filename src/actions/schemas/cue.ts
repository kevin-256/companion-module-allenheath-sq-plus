import type { Equal, Expect } from 'type-testing'

/** Action IDs for all actions that change the mixer's current cue. */
export const CueActionId = {
	CueRecall: 'cue_recall',
	CueStep: 'cue_step',
} as const

export type CueActionId = (typeof CueActionId)[keyof typeof CueActionId]

export const CueNumberOptionId = 'cue'
export const CueAdjustOptionId = 'cue' // XXX probably should rename this for clarity

/** Cue-related actions. */
export type CueActions = {
	[CueActionId.CueRecall]: {
		options: {
			[CueNumberOptionId]: number
		}
	}
	[CueActionId.CueStep]: {
		options: {
			[CueAdjustOptionId]: number
		}
	}
}

type assert_AllCueActionsAccountedFor = Expect<Equal<keyof CueActions, CueActionId>>
