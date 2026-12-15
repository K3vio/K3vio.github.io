export const NOTE_FREQ = {
  C4: 261.63,
  'C#4': 277.18,
  D4: 293.66,
  'D#4': 311.13,
  E4: 329.63,
  F4: 349.23,
  'F#4': 369.99,
  G4: 392.0,
  'G#4': 415.3,
  A4: 440.0,
  'A#4': 466.16,
  B4: 493.88,
  C5: 523.25,
}

const MIN_NOTE = 0.12

let context = null
const voices = new Map()

function getContext() {
  if (!context) {
    // On iPhone, Web Audio follows the ringer switch unless the page asks for
    // playback, so a phone on silent would otherwise play nothing at all.
    if (navigator.audioSession) navigator.audioSession.type = 'playback'
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    context = new AudioContextClass()
  }
  if (context.state !== 'running') {
    context.resume().catch(() => {})
  }
  return context
}

/**
 * Starts audio from inside a user gesture. Browsers only let a page start
 * sound from a gesture that counts as activation, and on touch screens the
 * start of a tap does not count: only its end (pointerup / touchend) does.
 * Playing one silent sample here is what fully unlocks audio on iOS Safari.
 */
export function unlockAudio() {
  const ctx = getContext()
  const buffer = ctx.createBuffer(1, 1, ctx.sampleRate)
  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.connect(ctx.destination)
  source.start(0)
  return ctx.state === 'running'
}

export function isAudioRunning() {
  return context?.state === 'running'
}

export function noteOn(note) {
  if (!NOTE_FREQ[note] || voices.has(note)) return
  const ctx = getContext()
  const now = ctx.currentTime
  const freq = NOTE_FREQ[note]

  const master = ctx.createGain()
  master.gain.setValueAtTime(0, now)
  master.gain.linearRampToValueAtTime(0.3, now + 0.008)
  master.gain.linearRampToValueAtTime(0.16, now + 0.18)

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 3400
  filter.Q.value = 0.6

  master.connect(filter)
  filter.connect(ctx.destination)

  const layers = [
    { type: 'sine', freq, detune: 0, gain: 1 },
    { type: 'triangle', freq, detune: 5, gain: 0.32 },
    { type: 'sine', freq: freq * 2, detune: 0, gain: 0.1 },
  ]

  const oscillators = layers.map(({ type, freq: f, detune, gain }) => {
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.value = f
    osc.detune.value = detune
    const gainNode = ctx.createGain()
    gainNode.gain.value = gain
    osc.connect(gainNode)
    gainNode.connect(master)
    osc.start(now)
    return osc
  })

  voices.set(note, { oscillators, master, startedAt: now })
}

export function noteOff(note) {
  const voice = voices.get(note)
  if (!voice) return
  const ctx = getContext()
  const now = ctx.currentTime
  const gain = voice.master.gain
  // Every note sounds for at least MIN_NOTE seconds. That keeps a quick tap
  // audible, and it matters most for the very first tap on a phone: audio only
  // starts when the tap ends, so the release arrives while the clock is still
  // frozen at the note's start and would otherwise silence it before it plays.
  const releaseAt = Math.max(now, voice.startedAt + MIN_NOTE)
  gain.cancelScheduledValues(releaseAt)
  if (releaseAt === now) gain.setValueAtTime(gain.value, now)
  gain.linearRampToValueAtTime(0, releaseAt + 0.35)
  voice.oscillators.forEach((osc) => osc.stop(releaseAt + 0.4))
  voices.delete(note)
}

export function stopAll() {
  Array.from(voices.keys()).forEach(noteOff)
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function playSequence(notes, { gap = 260, hold = 420 } = {}) {
  for (const note of notes) {
    noteOn(note)
    setTimeout(() => noteOff(note), hold)
    await delay(gap)
  }
}

/** Turn "c", "f#", "c5" into a key of NOTE_FREQ, or null. */
export function parseNote(token) {
  const match = /^([a-gA-G])(#|s)?([45])?$/.exec(token.trim())
  if (!match) return null
  const [, letter, sharp, octave] = match
  const note = `${letter.toUpperCase()}${sharp ? '#' : ''}${octave ?? '4'}`
  return NOTE_FREQ[note] ? note : null
}
