/**
 * DubEngine: a tiny Web Audio synth that plays a looping reggae "one-drop"
 * pattern and can route it through a dub FX chain (tape echo + EQ sweep +
 * spring-ish reverb) on demand. This powers the hero before/after toggle so
 * the interaction is genuinely audible with NO external audio files.
 *
 * TODO(assets): To use REAL samples instead of this synth, replace play()/build
 * with two <audio> sources (dry.wav / dubbed.wav) and crossfade between them.
 * Drop files in /public/assets/ and wire them in src/components/Hero.jsx.
 */
export default class DubEngine {
  constructor() {
    this.ctx = null
    this.master = null
    this.analyser = null
    this.dryGain = null
    this.wetInput = null
    this.delay = null
    this.feedback = null
    this.filter = null
    this.lfo = null
    this.playing = false
    this.dub = false
    this._timer = null
    this._next = 0
    this._step = 0
    this._tempo = 78 // classic dub BPM
  }

  _ensure() {
    if (this.ctx) return
    const AC = window.AudioContext || window.webkitAudioContext
    this.ctx = new AC()
    const ctx = this.ctx

    this.master = ctx.createGain()
    this.master.gain.value = 0.0
    this.analyser = ctx.createAnalyser()
    this.analyser.fftSize = 512
    this.master.connect(this.analyser)
    this.analyser.connect(ctx.destination)

    // Dry path
    this.dryGain = ctx.createGain()
    this.dryGain.gain.value = 1
    this.dryGain.connect(this.master)

    // Wet / dub path: input -> filter -> delay(feedback) -> master
    this.wetInput = ctx.createGain()
    this.wetInput.gain.value = 0

    this.filter = ctx.createBiquadFilter()
    this.filter.type = 'lowpass'
    this.filter.frequency.value = 1600
    this.filter.Q.value = 8

    this.delay = ctx.createDelay(1.0)
    this.delay.delayTime.value = 60 / this._tempo / 1.5 // dotted-ish echo
    this.feedback = ctx.createGain()
    this.feedback.gain.value = 0.55
    const wetOut = ctx.createGain()
    wetOut.gain.value = 0.9

    this.wetInput.connect(this.filter)
    this.filter.connect(this.delay)
    this.delay.connect(this.feedback)
    this.feedback.connect(this.delay) // echo feedback loop (tape echo)
    this.delay.connect(wetOut)
    this.wetInput.connect(wetOut) // pass dry-into-wet so signal is present
    wetOut.connect(this.master)

    // Slow filter sweep LFO for the dub "EQ sweep" motion
    this.lfo = ctx.createOscillator()
    this.lfoGain = ctx.createGain()
    this.lfoGain.gain.value = 900
    this.lfo.frequency.value = 0.12
    this.lfo.connect(this.lfoGain)
    this.lfoGain.connect(this.filter.frequency)
    this.lfo.start()
  }

  // One note of the synth bus, routed to BOTH dry and wet inputs.
  _voice(freq, time, dur, type, gain) {
    const ctx = this.ctx
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = type
    osc.frequency.value = freq
    g.gain.setValueAtTime(0.0001, time)
    g.gain.exponentialRampToValueAtTime(gain, time + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur)
    osc.connect(g)
    g.connect(this.dryGain)
    g.connect(this.wetInput)
    osc.start(time)
    osc.stop(time + dur + 0.05)
  }

  _scheduleStep(step, time) {
    // 8-step bar. Bass on 1 and the "&" of 3 (one-drop feel).
    const bass = [55, null, null, 55, 73.42, null, 49, null] // A1 / D2 / G1
    const skank = [null, 220, null, 220, null, 220, null, 220] // off-beat chord stabs
    if (bass[step]) this._voice(bass[step], time, 0.5, 'sine', 0.55)
    if (skank[step]) {
      this._voice(skank[step], time, 0.16, 'sawtooth', 0.12)
      this._voice(skank[step] * 1.5, time, 0.16, 'sawtooth', 0.09)
    }
    // a soft tick for groove
    if (step % 2 === 0) this._voice(880, time, 0.04, 'triangle', 0.04)
  }

  _loop() {
    const ctx = this.ctx
    const stepDur = 60 / this._tempo / 2 // eighth notes
    while (this._next < ctx.currentTime + 0.2) {
      this._scheduleStep(this._step % 8, this._next)
      this._next += stepDur
      this._step++
    }
    this._timer = setTimeout(() => this._loop(), 40)
  }

  async start() {
    this._ensure()
    if (this.ctx.state === 'suspended') await this.ctx.resume()
    if (this.playing) return
    this.playing = true
    this._next = this.ctx.currentTime + 0.06
    this._step = 0
    this.master.gain.cancelScheduledValues(this.ctx.currentTime)
    this.master.gain.setValueAtTime(this.master.gain.value, this.ctx.currentTime)
    this.master.gain.linearRampToValueAtTime(0.9, this.ctx.currentTime + 0.3)
    this._loop()
  }

  stop() {
    if (!this.ctx || !this.playing) return
    this.playing = false
    clearTimeout(this._timer)
    this.master.gain.cancelScheduledValues(this.ctx.currentTime)
    this.master.gain.setValueAtTime(this.master.gain.value, this.ctx.currentTime)
    this.master.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.25)
  }

  setDub(on) {
    this._ensure()
    this.dub = on
    const t = this.ctx.currentTime
    const ramp = 0.25
    // Crossfade between clean dry path and dub-processed wet path.
    this.dryGain.gain.cancelScheduledValues(t)
    this.wetInput.gain.cancelScheduledValues(t)
    this.dryGain.gain.setValueAtTime(this.dryGain.gain.value, t)
    this.wetInput.gain.setValueAtTime(this.wetInput.gain.value, t)
    this.dryGain.gain.linearRampToValueAtTime(on ? 0.0 : 1.0, t + ramp)
    this.wetInput.gain.linearRampToValueAtTime(on ? 1.0 : 0.0, t + ramp)
    // Push more echo + resonance when dubbed
    this.feedback.gain.linearRampToValueAtTime(on ? 0.6 : 0.2, t + ramp)
    this.filter.Q.linearRampToValueAtTime(on ? 11 : 2, t + ramp)
  }

  // For a quick "delay throw" flourish on the dubbed track
  throwEcho() {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    this.feedback.gain.cancelScheduledValues(t)
    this.feedback.gain.setValueAtTime(0.85, t)
    this.feedback.gain.linearRampToValueAtTime(this.dub ? 0.6 : 0.2, t + 1.4)
  }

  getLevels(bins = 28) {
    if (!this.analyser) return new Array(bins).fill(0)
    const data = new Uint8Array(this.analyser.frequencyBinCount)
    this.analyser.getByteFrequencyData(data)
    const out = []
    const span = Math.floor(data.length / bins)
    for (let i = 0; i < bins; i++) {
      let sum = 0
      for (let j = 0; j < span; j++) sum += data[i * span + j]
      out.push(sum / span / 255)
    }
    return out
  }

  dispose() {
    this.stop()
    if (this.ctx) this.ctx.close()
    this.ctx = null
  }
}
