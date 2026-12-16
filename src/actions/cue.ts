import type { CompanionActionDefinitions } from '@companion-module/base'
import type { sqInstance } from '../instance.js'
import { type Model } from '../mixer/model.js'
import { type Mixer } from '../mixer/mixer.js'
import { CueActionId, type CueActions, CueAdjustOptionId, CueNumberOptionId } from './schemas/cue.js'
import { type OptionValue } from './to-source-or-sink.js'
import type { OldCompanionMigrationAction } from '../upgrades/types.js'
import { type OneIndexed, oneIndexedNumber } from '../utils/indexed.js'
import { repr } from '../utils/pretty.js'

/**
 * The action ID of an action whose implementation was identical to that of
 * `CueActionId.CueRecall` in every way, so all uses of it are upgraded to
 * that action in an upgrade script.
 */
const ObsoleteSetCurrentCueId = 'current_cue'

/**
 * This module once supported 'cue_recall' and 'current_scue' actions that
 * were exactly identical (other than in actionId and the name for each visible
 * in UI).  Rewrite the latter sort of action to instead encode the former.
 */
export function tryCoalesceCueRecallActions(action: OldCompanionMigrationAction): boolean {
	if (action.actionId !== ObsoleteSetCurrentCueId) {
		return false
	}

	action.actionId = CueActionId.CueRecall
	return true
}

function toCue(instance: sqInstance, model: Model, cueOption: OptionValue): OneIndexed | null {
	const cue = Number(cueOption) | 0
	if (1 <= cue && cue <= model.cues) {
		return oneIndexedNumber(cue)
	}

	instance.log('error', `Attempting to recall invalid cue ${repr(cueOption)}, ignoring`)
	return null
}

const StepMin = -(300 - 1)
const StepMax = 300 - 1

function toCueStep(instance: sqInstance, stepOption: OptionValue): number | null {
	const step = Number(stepOption)
	if (StepMin <= step && step <= StepMax) {
		return step
	}

	instance.log('error', `Attempting to step an invalid amount ${repr(stepOption)}, ignoring`)
	return null
}

/**
 * Generate action definitions for modifying the mixer's current cue.
 *
 * @param instance
 *   The instance for which actions are being generated.
 * @param mixer
 *   The mixer object to use when executing the actions.
 * @returns
 *   The set of all cue action definitions.
 */
export function cueActions(instance: sqInstance, mixer: Mixer): CompanionActionDefinitions<CueActions> {
	const model = mixer.model

	return {
		[CueActionId.CueRecall]: {
			name: 'Recall cue',
			options: [
				{
					type: 'number',
					label: 'Cue nr.',
					id: CueNumberOptionId,
					default: 1,
					min: 1,
					max: model.cues,
					asInteger: true,
					expressionDescription: `Expression must evaluate to an integer between 1 and ${model.cues}`,
				},
			],
			callback: async ({ options }) => {
				const cue = toCue(instance, model, options[CueNumberOptionId])
				if (cue === null) {
					return
				}
				mixer.setCue(cue)
			},
		},

		[CueActionId.CueStep]: {
			name: 'Cue step',
			options: [
				{
					type: 'number',
					label: 'Cue +/-',
					id: CueAdjustOptionId,
					default: 1,
					asInteger: true,
					min: StepMin,
					max: StepMax,
					expressionDescription: `Expression should evaluate to the integer to add/subtract to the current cue`,
				},
			],
			callback: async ({ options }) => {
				const adjust = toCueStep(instance, options[CueAdjustOptionId])
				if (adjust === null) {
					return
				}
				mixer.stepCueBy(adjust)
			},
		},
	}
}
