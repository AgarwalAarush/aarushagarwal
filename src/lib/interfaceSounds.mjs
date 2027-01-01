// Short interaction cues inspired by kadir.design. Times are in milliseconds.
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

export function playCue(cue) {
  if (typeof window === 'undefined') return;
  if (cue === 'hover' && engine?.ctx.state !== 'running') return;
  try {
    engine ??= createEngine();
    if (!engine) return;
    const { ctx, input, noise } = engine;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    renderCue(ctx, input, noise, cue);
  } catch {
    // Navigation must also work in a document where audio output is blocked.
  }
}

export function renderCue(ctx, input, noise, cue) {
  const now = ctx.currentTime;
  function tone(from, to, ms, peak, { delay=0, attack=3, glide=ms, direct=false, soft=false, type='sine' }={}) {
    const t = now + delay/1000;
    const end = t + ms/1000;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t+glide/1000);
    gain.gain.setValueAtTime(.0001,t);
    if (soft) {
      gain.gain.linearRampToValueAtTime(peak,t+attack/1000);
      gain.gain.exponentialRampToValueAtTime(peak*.4,t+(end-t)*.26);
    } else {
      gain.gain.exponentialRampToValueAtTime(peak,t+attack/1000);
    }
    gain.gain.exponentialRampToValueAtTime(.0001,end);
    osc.connect(gain).connect(direct ? ctx.destination : input);
    osc.start(t);
    osc.stop(end+.01);
  }
  const bell = { direct:true, attack:4 };
  if (cue === 'article') {
    // A single rounded tap, with a quiet overtone that fades before the body.
    tone(266,304,228,.128,{ direct:true, soft:true, attack:11, glide:83 });
    tone(532,608,102,.025,{ direct:true, soft:true, attack:8, glide:83 });
  } else if (cue === 'open' || cue === 'close') {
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
