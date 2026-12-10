import type { CompanionVariableDefinitions, JsonValue } from '@companion-module/base'
import type VMixInstance from '../index.js'

export type ReplayVariablesSchema = Partial<{
  replay_recording: string
  replay_live: string
  replay_forward: string
  replay_channel_mode: string
  replay_events: number
  replay_eventsa: number
  replay_eventsb: number
  replay_events_json: JsonValue
  replay_cameraa: number
  replay_camerab: number
  replay_quad_view: string
  replay_speed: number
  replay_speeda: number
  replay_speedb: number
  replay_timecode: string
  replay_timecodea: string
  replay_timecodeb: string
  replay_json: JsonValue
  replay_channel_a: JsonValue
  replay_channel_b: JsonValue
  [key: `replay_channel_${string}_events`]: number
  [key: `replay_channel_${string}_playing`]: boolean
  [key: `replay_channel_${string}_camera`]: number
  [key: `replay_channel_${string}_clips`]: string
  [key: `replay_channel_${string}_remaining`]: string
  [key: `replay_channel_${string}_id`]: string
  [key: `replay_channel_${string}_in`]: string
  [key: `replay_channel_${string}_out`]: string
  [key: `replay_channel_${string}_timecode`]: string
  [key: `replay_channel_${string}_speed`]: string
  [key: `replay_channel_${string}_tag`]: string
}>

export const replayDefinitions = (instance: VMixInstance): CompanionVariableDefinitions<ReplayVariablesSchema> => {
  const definitions: CompanionVariableDefinitions = {}

  if (!instance.config.variablesShowReplay) return definitions

  definitions.replay_recording = { name: 'Replay Recording' }
  definitions.replay_live = { name: 'Replay Live' }
  definitions.replay_forward = { name: 'Replay Forward' }
  definitions.replay_channel_mode = { name: 'Replay Channel Mode' }
  definitions.replay_events = { name: 'Replay Events' }
  definitions.replay_eventsa = { name: 'Replay Events A' }
  definitions.replay_eventsb = { name: 'Replay Events B' }
  definitions.replay_events_json = { name: 'Replay Event List JSON data' }
  definitions.replay_cameraa = { name: 'Replay Camera A' }
  definitions.replay_camerab = { name: 'Replay Camera B' }
  definitions.replay_quad_view = { name: 'Replay Quad View' }
  definitions.replay_speed = { name: 'Replay Speed' }
  definitions.replay_speeda = { name: 'Replay Speed A' }
  definitions.replay_speedb = { name: 'Replay Speed B' }
  definitions.replay_timecode = { name: 'Replay Timecode' }
  definitions.replay_timecodea = { name: 'Replay Timecode A' }
  definitions.replay_timecodeb = { name: 'Replay Timecode B' }
  definitions.replay_json = { name: 'Replay JSON data' }
  definitions.replay_channel_a = { name: 'Replay Channel A JSON data' }
  definitions.replay_channel_b = { name: 'Replay Channel B JSON data' }

  const channels = ['A', 'B']

  for (const channel of channels) {
    definitions[`replay_channel_${channel.toLowerCase()}_events`] = { name: `Replay Channel ${channel} Events` }
    definitions[`replay_channel_${channel.toLowerCase()}_playing`] = { name: `Replay Channel ${channel} Playing` }
    definitions[`replay_channel_${channel.toLowerCase()}_camera`] = { name: `Replay Channel ${channel} Camera` }
    definitions[`replay_channel_${channel.toLowerCase()}_clips`] = { name: `Replay Channel ${channel} Clips` }
    definitions[`replay_channel_${channel.toLowerCase()}_remaining`] = { name: `Replay Channel ${channel} Remaining` }
    definitions[`replay_channel_${channel.toLowerCase()}_id`] = { name: `Replay Channel ${channel} ID` }
    definitions[`replay_channel_${channel.toLowerCase()}_in`] = { name: `Replay Channel ${channel} In` }
    definitions[`replay_channel_${channel.toLowerCase()}_out`] = { name: `Replay Channel ${channel} Out` }
    definitions[`replay_channel_${channel.toLowerCase()}_timecode`] = { name: `Replay Channel ${channel} Timecode` }
    definitions[`replay_channel_${channel.toLowerCase()}_speed`] = { name: `Replay Channel ${channel} Speed` }
    definitions[`replay_channel_${channel.toLowerCase()}_tag`] = { name: `Replay Channel ${channel} Tag` }
  }

  return definitions
}

export const replayValues = async (instance: VMixInstance): Promise<ReplayVariablesSchema> => {
  const variables: ReplayVariablesSchema = {}

  if (!instance.config.variablesShowReplay) return variables

  variables.replay_recording = instance.data.replay.recording.toString()
  variables.replay_live = instance.data.replay.live.toString()
  variables.replay_forward = instance.data.replay.forward.toString()
  variables.replay_channel_mode = instance.data.replay.channelMode
  variables.replay_events = instance.data.replay.events
  variables.replay_eventsa = instance.data.replay.eventsA
  variables.replay_eventsb = instance.data.replay.eventsB
  variables.replay_events_json = (instance.data.replayEvents as unknown as JsonValue) || []
  variables.replay_cameraa = instance.data.replay.cameraA
  variables.replay_camerab = instance.data.replay.cameraB
  variables.replay_quad_view = instance.data.replay.quadMode.toString()
  variables.replay_speed = instance.data.replay.speed
  variables.replay_speeda = instance.data.replay.speedA
  variables.replay_speedb = instance.data.replay.speedB
  variables.replay_timecode = instance.data.replay.timecode
  variables.replay_timecodea = instance.data.replay.timecodeA
  variables.replay_timecodeb = instance.data.replay.timecodeB
  variables.replay_json = instance.data.replay as unknown as JsonValue
  variables.replay_channel_a = (instance.data.replay.channels[0] as unknown as JsonValue) || {}
  variables.replay_channel_b = (instance.data.replay.channels[1] as unknown as JsonValue) || {}

  const channels = ['A', 'B']

  for (const channel of channels) {
    const channelData = instance.data.replay.channels[channels.indexOf(channel)] || {}

    variables[`replay_channel_${channel.toLowerCase()}_events`] = channelData.events || 1
    variables[`replay_channel_${channel.toLowerCase()}_playing`] = channelData.playing || false
    variables[`replay_channel_${channel.toLowerCase()}_camera`] = channelData.camera || 1
    variables[`replay_channel_${channel.toLowerCase()}_clips`] = channelData.clips || ''
    variables[`replay_channel_${channel.toLowerCase()}_remaining`] = channelData.remaining || ''
    variables[`replay_channel_${channel.toLowerCase()}_id`] = channelData.id || ''
    variables[`replay_channel_${channel.toLowerCase()}_in`] = channelData.in || ''
    variables[`replay_channel_${channel.toLowerCase()}_out`] = channelData.out || ''
    variables[`replay_channel_${channel.toLowerCase()}_timecode`] = channelData.timecode || ''
    variables[`replay_channel_${channel.toLowerCase()}_speed`] = channelData.speed || ''
    variables[`replay_channel_${channel.toLowerCase()}_tag`] = channelData.tag || ''
  }

  return variables
}
