import { formatTime, getVariableChanges, volumeTodB, volumeToLinear } from '../utils.js'

describe('volume conversion', () => {
  test('volumeToLinear maps the vMix amplitude range to 0-100', () => {
    expect(volumeToLinear(0)).toBe(0)
    expect(volumeToLinear(100)).toBe(100)
    expect(volumeToLinear(50)).toBeCloseTo(84.09, 2)
  })

  test('volumeTodB returns 0 dB at full amplitude and -inf when silent', () => {
    expect(volumeTodB(100)).toBe(0)
    expect(volumeTodB(0)).toBe(-Infinity)
    expect(volumeTodB(50)).toBeCloseTo(-6.02, 2)
  })
})

describe('formatTime', () => {
  test('formats milliseconds and seconds consistently', () => {
    expect(formatTime(90000, 'ms', 'hh:mm:ss')).toBe('00:01:30')
    expect(formatTime(90, 's', 'mm:ss')).toBe('01:30')
  })
})

describe('getVariableChanges', () => {
  const current = { input_1_name: 'Cam 1', input_2_name: 'Cam 2', input_6_name: 'Cam 6' }

  test('sets variables that no longer exist to undefined', () => {
    const next = { input_1_name: 'Cam 1', input_2_name: 'Cam 2' }

    expect(getVariableChanges(current, next, false)).toEqual({ input_1_name: 'Cam 1', input_2_name: 'Cam 2', input_6_name: undefined })
    expect(getVariableChanges(current, next, true)).toEqual({ input_6_name: undefined })
  })

  test('does not add removed variables to the object kept as the current state', () => {
    const next = { input_1_name: 'Cam 1' }

    getVariableChanges(current, next, false)
    expect(next).toEqual({ input_1_name: 'Cam 1' })
    expect(getVariableChanges(next, { input_1_name: 'Cam 1' }, false)).toEqual({ input_1_name: 'Cam 1' })
  })

  test('returns all variables without the diff check and only changed or new ones with it', () => {
    const next = { input_1_name: 'Cam 1', input_2_name: 'Wide', input_6_name: 'Cam 6', input_7_name: 'Cam 7' }

    expect(getVariableChanges(current, next, false)).toBe(next)
    expect(getVariableChanges(current, next, true)).toEqual({ input_2_name: 'Wide', input_7_name: 'Cam 7' })
  })

  test('returns no changes with the diff check when nothing changed', () => {
    expect(getVariableChanges(current, { ...current }, true)).toEqual({})
  })
})
