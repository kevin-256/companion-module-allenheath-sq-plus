export const ScenePresetId = {
	Next: 'scene-next',
	Previous: 'scene-previous',
	Recall: 'scene-recall',
	Current: 'scene-current',
} as const

export const MMCPresetId = {
	Stop: 'stop',
	Play: 'play',
	DeferredPlay: 'deferred-play',
	FastForward: 'fast-forward',
	Rewind: 'rewind',
	RecordStrobe: 'record-strobe',
	RecordExit: 'record-exit',
	RecordPause: 'record-pause',
	Pause: 'pause',
	Eject: 'eject',
	Chase: 'chase',
	MMCReset: 'mmc-reset',
} as const

export const MuteInputChannelPresetId = 'mute-input-channel-preset'
export const MuteLRPresetId = 'mute-lr-preset'
export const MuteMixPresetId = 'mute-mix-preset'
export const MuteGroupPresetId = 'mute-group-preset'
export const MuteMatrixPresetId = 'mute-matrix-preset'
export const MuteFXSendPresetId = 'mute-fxsend-preset'
export const MuteFXUltraSendPresetId = 'mute-fxultrasend-preset'
export const MuteFXReturnPresetId = 'mute-fxreturn-preset'
export const MuteFXUltraReturnPresetId = 'mute-fxultrareturn-preset'
export const MuteDCAPresetId = 'mute-dca-preset'
export const MuteMuteGroupPresetId = 'mute-mutegroup-preset'

export const TalkbackPresetId = 'talkback-button-preset'

export type MuteChannelWithLevelPresetId = `mute-with-level-inputchannel${number}`
