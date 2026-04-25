// Futuristic sound effects using Web Audio API
// Generates cyberpunk-style UI sounds on the client

export type SoundType = 'click' | 'hover' | 'add' | 'delete' | 'complete' | 'open' | 'close'

export class SoundFX {
  private audioContext: AudioContext | null = null
  private masterGain: GainNode | null = null
  private initialised = false
  private volume = 0.3

  constructor(volume = 0.3) {
    this.volume = volume
  }

  private init(): boolean {
    if (this.initialised) return true

    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      if (!this.audioContext) return false

      this.masterGain = this.audioContext.createGain()
      this.masterGain.gain.value = this.volume
      this.masterGain.connect(this.audioContext.destination)
      this.initialised = true
      return true
    } catch (e) {
      console.warn('Audio API not supported:', e)
      return false
    }
  }

  private resumeContext() {
    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume()
    }
  }

  private osc(
    freq: number,
    type: OscillatorType,
    duration: number,
    startTime = 0,
    gain = 1
  ) {
    if (!this.audioContext || !this.masterGain) return

    const osc = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, this.audioContext.currentTime + startTime)

    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime + startTime)
    gainNode.gain.linearRampToValueAtTime(gain, this.audioContext.currentTime + startTime + 0.01)
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + startTime + duration)

    osc.connect(gainNode)
    gainNode.connect(this.masterGain)

    osc.start(this.audioContext.currentTime + startTime)
    osc.stop(this.audioContext.currentTime + startTime + duration)
  }

  private fm(baseFreq: number, modFreq: number, modDepth: number, duration: number) {
    if (!this.audioContext || !this.masterGain) return

    const carrier = this.audioContext.createOscillator()
    const modulator = this.audioContext.createOscillator()
    const modGain = this.audioContext.createGain()
    const gainNode = this.audioContext.createGain()

    carrier.type = 'sine'
    modulator.type = 'sine'

    carrier.frequency.value = baseFreq
    modulator.frequency.value = modFreq
    modGain.gain.value = modDepth

    modulator.connect(modGain)
    modGain.connect(carrier.frequency)

    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime)
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.5, this.audioContext.currentTime + 0.01)
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration)

    carrier.connect(gainNode)
    gainNode.connect(this.masterGain)

    modulator.start()
    carrier.start()
    modulator.stop(this.audioContext.currentTime + duration)
    carrier.stop(this.audioContext.currentTime + duration)
  }

  private noise(duration: number, filterFreq = 2000) {
    if (!this.audioContext || !this.masterGain) return

    const bufferSize = this.audioContext.sampleRate * duration
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1
    }

    const noise = this.audioContext.createBufferSource()
    noise.buffer = buffer

    const filter = this.audioContext.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = filterFreq

    const gainNode = this.audioContext.createGain()
    gainNode.gain.setValueAtTime(this.volume * 0.3, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration)

    noise.connect(filter)
    filter.connect(gainNode)
    gainNode.connect(this.masterGain)

    noise.start()
    noise.stop(this.audioContext.currentTime + duration)
  }

  private sweep(startFreq: number, endFreq: number, duration: number) {
    if (!this.audioContext || !this.masterGain) return

    const osc = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(startFreq, this.audioContext.currentTime)
    osc.frequency.exponentialRampToValueAtTime(endFreq, this.audioContext.currentTime + duration)

    gainNode.gain.setValueAtTime(this.volume * 0.4, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration)

    osc.connect(gainNode)
    gainNode.connect(this.masterGain)

    osc.start()
    osc.stop(this.audioContext.currentTime + duration)
  }

  // ── Public methods ───────────────────────────────────────

  click() {
    if (!this.init()) return
    this.resumeContext()
    this.osc(800, 'sine', 0.05, 0, 0.6)
    this.osc(1200, 'triangle', 0.08, 0.01, 0.3)
  }

  hover() {
    if (!this.init()) return
    this.resumeContext()
    this.sweep(200, 600, 0.1)
  }

  add() {
    if (!this.init()) return
    this.resumeContext()
    this.fm(880, 1200, 100, 0.15)
    this.fm(1760, 0, 0, 0.12)
    this.osc(880, 'sine', 0.1, 0, 0.2)
  }

  delete() {
    if (!this.init()) return
    this.resumeContext()
    this.sweep(600, 150, 0.15)
    this.noise(0.08, 1000)
  }

  complete() {
    if (!this.init()) return
    this.resumeContext()
    this.osc(523.25, 'sine', 0.2, 0, 0.4)  // C5
    this.osc(659.25, 'sine', 0.25, 0.08, 0.3)  // E5
    this.osc(783.99, 'sine', 0.3, 0.16, 0.2)  // G5
    this.osc(1046.5, 'sine', 0.4, 0.1, 0.15)  // C6
  }

  open() {
    if (!this.init()) return
    this.resumeContext()
    this.sweep(300, 800, 0.2)
    this.fm(800, 1200, 50, 0.12)
  }

  close() {
    if (!this.init()) return
    this.resumeContext()
    this.sweep(600, 200, 0.15)
  }

  error() {
    if (!this.init()) return
    this.resumeContext()
    this.osc(150, 'square', 0.1, 0, 0.3)
    this.noise(0.08, 800)
  }
}

// ── Singletons per sound type with individual volumes ────────

const clickFX = new SoundFX(0.25)
const hoverFX = new SoundFX(0.2)
const addFX = new SoundFX(0.3)
const deleteFX = new SoundFX(0.3)
const completeFX = new SoundFX(0.4)
const openFX = new SoundFX(0.3)
const closeFX = new SoundFX(0.25)

export const soundFX = {
  click: () => clickFX.click(),
  hover: () => hoverFX.hover(),
  add: () => addFX.add(),
  delete: () => deleteFX.delete(),
  complete: () => completeFX.complete(),
  open: () => openFX.open(),
  close: () => closeFX.close(),
}

// Hook wrapper for React components
export function useSound() {
  return soundFX
}
