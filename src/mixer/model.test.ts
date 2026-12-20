import { describe, expect, test } from 'vitest'
import { Model } from './model.js'
import { LR } from '../types.js'
import {
	type SQConfig,
	FaderLawOptionId,
	TalkbackChannelOptionId,
	MidiChannelOptionId,
	RetrieveStatusOptionId,
} from '../config.js'

describe('Model.forEach', () => {
	const config: SQConfig = {
		host: '',
		model: 'SQ5_PLUS',
		[FaderLawOptionId]: 'AudioTaper',
		[TalkbackChannelOptionId]: 3,
		[MidiChannelOptionId]: 7,
		[RetrieveStatusOptionId]: 'nosts',
		verbose: true,
		isMatrix1Stereo: false,
		isMatrix2Stereo: true,
		isMatrix3Stereo: false,
	}
	const model = new Model(config)

	// Use matrix because there are few enough to readably list them all out.
	test('matrix', () => {
		const results: [number, string, string][] = []

		model.forEach('matrix', (n, label, desc) => {
			results.push([n, label, desc])
		})

		expect(results).toEqual([
			[0, 'MATRIX 1', 'Matrix 1'],
			[1, 'MATRIX 2', 'Matrix 2'],
			[2, 'MATRIX 3', 'Matrix 3'],
			[3, 'MATRIX 4', 'Matrix 4'],
			[4, 'MATRIX 5', 'Matrix 5'],
		])
	})

	// Test lr specially because it used to return not 0 for its one element,
	// but 99 (which used to be the value of `LR`).
	test('lr', () => {
		// Although `LR` is a constant string now, this shouldn't affect the
		// enumeration of LR signals.
		expect(LR).toBe('LR')

		const results: [number, string, string][] = []

		model.forEach('lr', (n, label, desc) => {
			results.push([n, label, desc])
		})

		expect(results).toEqual([[0, 'LR', 'LR']])
	})
})
