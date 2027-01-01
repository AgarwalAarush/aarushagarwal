// Web Audio cues matched to kadir.design's active sound mapping. Times in ms.
let engine;
function createEngine() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  const ctx = new Audio();
  const input = ctx.createGain();
  const compressor = ctx.createDynamicsCompressor();
  const output = ctx.createGain();
  input.gain.value = .49;
  compressor.threshold.value = -20;
  compressor.knee.value = 8;
  compressor.ratio.value = 10;
  compressor.attack.value = .001;
  compressor.release.value = .06;
  output.gain.value = 1.8;
  input.connect(compressor).connect(output).connect(ctx.destination);
  const noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .06), ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  return { ctx, input, noise };
}

let pendingHover = false;
// A real gesture supersedes any hover waiting for autoplay permission.
export function unlockAudio() {
  pendingHover = false;
  if (typeof window === 'undefined') return;
  try {
    engine ??= createEngine();
    const ctx = engine?.ctx;
    if (ctx?.state === 'suspended' || ctx?.state === 'interrupted') {
      return ctx.resume().catch(() => {});
    }
  } catch {
    // Sound is optional in browsers that restrict playback.
  }
}

export function playCue(cue) {
  pendingHover = false;
  // Try autoplay once. Never queue hovers behind a blocked AudioContext.
  if (cue === 'hover' && !engine) {
    const started = performance.now();
    const pending = unlockAudio();
    if (pending && engine?.ctx.state !== 'running') {
      pendingHover = true;
      pending.then(() => {
        if (pendingHover && performance.now() - started < 60 && engine.ctx.state === 'running') {
          emit('hover');
        }
        pendingHover = false;
      });
      return;
    }
  }
  if (cue === 'hover' && engine?.ctx.state !== 'running') return;
  if (engine?.ctx.state !== 'running') unlockAudio();
  emit(cue);
}

function emit(cue) {
  if (!engine) return;
  try {
    const { ctx, input, noise } = engine;
    renderCue(ctx, input, noise, cue);
  } catch {
    // A failed cue must never interrupt navigation.
  }
}

export function renderCue(ctx, input, noise, cue) {
  const now = ctx.currentTime;
  function tone(from, to, ms, peak, { delay=0, attack=3, glide=ms, direct=false, type='sine' }={}) {
    const t = now + delay/1000;
    const end = t + ms/1000;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t+glide/1000);
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(peak,t+attack/1000);
    gain.gain.exponentialRampToValueAtTime(.0001,end);
    osc.connect(gain).connect(direct ? ctx.destination : input);
    osc.start(t);
    // Match the reference's short release after the gain reaches its floor.
    osc.stop(end + (direct ? .03 : .02));
  }
  const bell = { direct:true, attack:4 };
  // Project opens and closes use the same pair as sound on and off.
  if (cue === 'open' || cue === 'close') {
    const [a,b] = cue === 'open' ? [660,990] : [990,660];
    tone(a,a,70,.112,bell);
    tone(b,b,90,.112,{ ...bell,delay:70 });
  } else if (cue === 'light' || cue === 'dark') {
    const up = cue === 'light';
    tone(up?440:880,up?880:440,160,.112,bell);
  } else if (cue === 'hover') {
    const shift = .96 + Math.random()*.08;
    tone(1500*shift,1400*shift,22,.045,{ attack:1 });
  } else if (cue === 'glass') {
    const hit = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    hit.buffer = noise;
    filter.type = 'highpass';
    filter.frequency.value = 4600;
    gain.gain.setValueAtTime(.1,now);
    gain.gain.exponentialRampToValueAtTime(.0001,now+.005);
    hit.connect(filter).connect(gain).connect(input);
    hit.start(now);
    hit.stop(now+.015);
    tone(2300,1700,12,.06,{ type:'triangle',attack:0.1 });
  } else if (cue === 'link') {
    tone(220,188,150,.55,{ glide:50 });
    tone(400,376,45,.12);
  } else if (cue === 'pluck') {
    tone(1175,1100,120,.0896,bell);
    tone(2350,2350,40,.02688,bell);
  }
}
