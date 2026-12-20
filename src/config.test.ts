import { describe, expect, test } from 'vitest'
import {
	type RawConfig,
	tryEnsureLabelInConfig,
	tryEnsureModelOptionInConfig,
	tryRemoveUnnecessaryLabelInConfig,
	tryRenameVariousConfigIds,
} from './config.js'

describe('config upgrade to specify a missing model', () => {
	test('config without model', () => {
		const configMissingModel: RawConfig = {
			host: '127.0.0.1',
			level: 'LinearTaper',
			talkback: 0,
			midich: 0,
			status: 'full',
			label: 'SQ',
			verbose: false,
		}

		expect('model' in configMissingModel).toBe(false)

		expect(tryEnsureModelOptionInConfig(configMissingModel)).toBe(true)

		expect('model' in configMissingModel).toBe(true)
		expect(configMissingModel.model).toBe('SQ5_PLUS')
	})

	test("config with model='SQ5_PLUS'", () => {
		const configWithModelSQ5PLus: RawConfig = {
			host: '127.0.0.1',
			model: 'SQ5 +',
			level: 'LinearTaper',
			talkback: 0,
			midich: 0,
			status: 'full',
			label: 'SQ',
			verbose: false,
		}

		expect('model' in configWithModelSQ5PLus).toBe(true)
		expect(configWithModelSQ5PLus.model).toBe('SQ5_PLUS')

		expect(tryEnsureModelOptionInConfig(configWithModelSQ5PLus)).toBe(false)

		expect('model' in configWithModelSQ5PLus).toBe(true)
		expect(configWithModelSQ5PLus.model).toBe('SQ5_PLUS')
	})

	test("config with model='SQ7_PLUS'", () => {
		const configWithModelSQ7Plus: RawConfig = {
			host: '127.0.0.1',
			model: 'SQ7_PLUS',
			level: 'LinearTaper',
			talkback: 0,
			midich: 0,
			status: 'full',
			label: 'SQ',
			verbose: false,
		}

		expect('model' in configWithModelSQ7Plus).toBe(true)
		expect(configWithModelSQ7Plus.model).toBe('SQ7_PLUS')

		expect(tryEnsureModelOptionInConfig(configWithModelSQ7Plus)).toBe(false)

		expect('model' in configWithModelSQ7Plus).toBe(true)
		expect(configWithModelSQ7Plus.model).toBe('SQ7_PLUS')
	})
})

describe('config upgrade to specify a missing label', () => {
	test('config without label', () => {
		const configMissingLabel: RawConfig = {
			host: '127.0.0.1',
			model: 'SQ5_PLUS',
			level: 'LinearTaper',
			talkback: 0,
			midich: 0,
			status: 'full',
			verbose: false,
		}

		expect('label' in configMissingLabel).toBe(false)

		expect(tryEnsureLabelInConfig(configMissingLabel)).toBe(true)

		expect('label' in configMissingLabel).toBe(true)
		expect(configMissingLabel.label).toBe('SQ')
	})

	test("config with label='sq5_plus'", () => {
		const configWithLabelSQ5Plus: RawConfig = {
			host: '127.0.0.1',
			model: 'SQ5_PLUS',
			level: 'LinearTaper',
			talkback: 0,
			midich: 0,
			status: 'full',
			label: 'sq5',
			verbose: false,
		}

		expect('label' in configWithLabelSQ5Plus).toBe(true)
		expect(configWithLabelSQ5Plus.label).toBe('sq5_plus')

		expect(tryEnsureLabelInConfig(configWithLabelSQ5Plus)).toBe(false)

		expect('label' in configWithLabelSQ5Plus).toBe(true)
		expect(configWithLabelSQ5Plus.label).toBe('sq5_plus')
	})
})

describe('config upgrade to remove an unnecessary label', () => {
	test('config without label', () => {
		const configMissingLabel: RawConfig = {
			host: '127.0.0.1',
			model: 'SQ5_PLUS',
			level: 'LinearTaper',
			talkback: 0,
			midich: 0,
			status: 'full',
			verbose: false,
		}

		expect('label' in configMissingLabel).toBe(false)

		expect(tryRemoveUnnecessaryLabelInConfig(configMissingLabel)).toBe(false)

		expect('label' in configMissingLabel).toBe(false)
	})

	test('config with label', () => {
		const configWithLabel: RawConfig = {
			host: '127.0.0.1',
			model: 'SQ5_PLUS',
			level: 'LinearTaper',
			talkback: 0,
			midich: 0,
			status: 'full',
			verbose: false,
			label: 'SQ',
		}

		expect('label' in configWithLabel).toBe(true)

		expect(tryRemoveUnnecessaryLabelInConfig(configWithLabel)).toBe(true)

		expect('label' in configWithLabel).toBe(false)
	})
})

describe('config field renames', () => {
	test('level', () => {
		const config: RawConfig = {
			host: '',
			model: 'SQ5_PLUS',
			level: 'AudioTaper',
			talkback: 3,
			midich: 7,
			status: 'nosts',
			verbose: true,
		}

		let tryResult = true
		for (let i = 0; i < 2; i++) {
			expect(tryRenameVariousConfigIds(config)).toBe(tryResult)
			tryResult = false

			expect(config).not.toHaveProperty('level')
			expect(config).toHaveProperty('faderLaw', 'AudioTaper')

			expect(config).not.toHaveProperty('talkback')
			expect(config).toHaveProperty('talkbackChannel', 3)

			expect(config).not.toHaveProperty('midich')
			expect(config).toHaveProperty('midiChannel', 7)

			expect(config).not.toHaveProperty('status')
			expect(config).toHaveProperty('retrieveStatusAtStartup', 'nosts')
		}
	})
})
