// Browser features that need the browser's own events: permission for the
// motion sensor, waking up the sound, sharing, distances to notch and edges.
{
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const touch = matchMedia('(pointer: coarse)').matches;
  const Motion = window.DeviceMotionEvent;
  const mustAsk = !!Motion && typeof Motion.requestPermission === 'function';
  let onReading = null, listening = false, answer = mustAsk ? null : 'granted';

  // iOS reports gravity with the opposite sign of the standard
  const read = (e) => {
    const a = e.accelerationIncludingGravity, s = ios ? -1 : 1;
    if (onReading && a && a.x !== null) onReading(a.x * s, a.y * s, a.z * s);
  };
  const listen = () => {
    if (listening || !onReading || answer !== 'granted') return;
    listening = true;
    addEventListener('devicemotion', read);
  };

  // Every loop starts and ends with a quarter second of itself, so that it can
  // repeat inside the file: compressed files have small gaps at their ends.
  const LEAD = 0.25;
  const SAND = new Set(['sand', 'grit', 'dust', 'flakes', 'gems', 'slide', 'glass', 'swirl', 'swell']);
  const LENGTH = { water: 38, rain: 34, forest: 46, sea: 56, wind: 44, ambient: 60, sand: 24, grit: 24, dust: 27, flakes: 23, gems: 29, slide: 21, glass: 19, swirl: 17, swell: 64 };
  const Context = window.AudioContext ?? window.webkitAudioContext;
  const wanted = new Map(), files = new Map(), voices = new Map(), rates = new Map(), pans = new Map();
  let audio = null, master = null, tried = 0, failure = '', silence = null;

  // Reaching for the loudspeaker can take a tenth of a second and more. Where
  // sound made early may start later, that happens while nobody touches.
  let spare = null;
  if (Context && !ios) {
    addEventListener('load', () => setTimeout(() => {
      try { if (!audio) spare = new Context(); } catch { /* then with the first touch */ }
    }, 1200));
  }

  // Called inside a touch only: iPhones keep sound silent that begins earlier.
  const open = () => {
    try {
      // 'playback' keeps the music audible when the ringer is switched off
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch { /* not allowed inside this page */ }
    audio = spare ?? new Context();
    spare = null;
    // Small speakers swallow the low tones the music lives on: lift the middle,
    // raise everything and let a limiter catch the peaks.
    master = audio.createGain();
    master.gain.value = 2.6;
    const middle = audio.createBiquadFilter();
    middle.type = 'highshelf';
    middle.frequency.value = 350;
    middle.gain.value = touch ? 7 : 0;
    const limit = audio.createDynamicsCompressor();
    limit.threshold.value = -10;
    limit.knee.value = 6;
    limit.ratio.value = 16;
    limit.attack.value = 0.004;
    master.connect(middle);
    middle.connect(limit);
    limit.connect(audio.destination);
    voices.clear();
    const first = audio.createBufferSource(); // unlocks the output
    first.buffer = audio.createBuffer(1, 1, 22050);
    first.connect(audio.destination);
    first.start(0);
    for (const [name, v] of wanted) if (v) voice(name, v, 2.5);
    load('ping').catch(() => {}); // answers to a touch must not wait
  };

  // The ringer switch also silences pages without an ordinary media element.
  const unmute = () => {
    if (!ios) return;
    if (!silence) {
      const n = 4000, b = new Uint8Array(44 + n).fill(128), d = new DataView(b.buffer);
      const text = (o, t) => { for (let i = 0; i < 4; i++) b[o + i] = t.charCodeAt(i); };
      text(0, 'RIFF'); d.setUint32(4, 36 + n, true); text(8, 'WAVE'); text(12, 'fmt ');
      d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
      d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true);
      text(36, 'data'); d.setUint32(40, n, true);
      silence = document.createElement('audio');
      silence.loop = true;
      silence.setAttribute('playsinline', '');
      silence.src = 'data:audio/wav;base64,' + btoa(String.fromCharCode(...b));
    }
    if (silence.paused) silence.play()?.catch(() => {});
  };

  const load = (name) => {
    if (!files.has(name)) {
      files.set(name, (async () => {
        const r = await fetch(`audio/${name}.mp3`);
        if (!r.ok) throw new Error(`${name} ${r.status}`);
        const data = await r.arrayBuffer();
        return new Promise((ok, no) => audio.decodeAudioData(data, ok, no));
      })());
      files.get(name).catch(() => files.delete(name));
    }
    return files.get(name);
  };
  // Older iPhones have no panner; there everything stays in the middle.
  const side = (node, value) => {
    if (!audio.createStereoPanner) { node.connect(master); return null; }
    const p = audio.createStereoPanner();
    p.pan.value = value;
    node.connect(p);
    p.connect(master);
    return p;
  };
  const voice = (name, volume, seconds) => {
    const context = audio, gain = context.createGain();
    gain.gain.value = 0;
    const v = { gain, ready: false, panner: side(gain, pans.get(name) ?? 0) };
    voices.set(name, v);
    fade(v, volume, seconds);
    const attempt = (left) => load(name).then((buffer) => {
      if (context !== audio) return;
      const s = context.createBufferSource();
      s.buffer = buffer;
      s.loop = true;
      s.loopStart = LEAD * 0.6;
      s.loopEnd = s.loopStart + LENGTH[name];
      s.playbackRate.value = rates.get(name) ?? 1;
      s.connect(gain);
      v.source = s;
      s.start(0, s.loopStart);
      v.ready = true;
      failure = '';
    }).catch((e) => {
      failure = String(e?.message ?? e).slice(0, 80);
      if (context !== audio) return;
      if (left) setTimeout(attempt, 3000, left - 1);
      else voices.delete(name);
    });
    attempt(3);
  };
  const fade = (v, volume, seconds) => {
    v.gain.gain.cancelScheduledValues(audio.currentTime);
    v.gain.gain.setTargetAtTime(volume, audio.currentTime, seconds / 3);
  };
  const sound = (name, volume, seconds) => {
    wanted.set(name, volume);
    if (!audio) return;
    const v = voices.get(name);
    if (v) fade(v, volume, seconds);
    else if (volume) voice(name, volume, Math.max(seconds, 2.5));
  };
  // the music consists of single notes and announces itself with `wake`
  let expected = false;
  const audible = () => expected || [...wanted.values()].some((v) => v > 0);

  const soundTouched = () => {
    if (!Context || document.hidden) return;
    if (!audio && !audible()) return;
    try {
      if (audio && audio.state !== 'running' && ++tried > 2) { // stuck: begin anew
        audio.close().catch(() => {});
        audio = null;
        tried = 0;
      }
      if (!audio) open();
      if (audio.state !== 'running') audio.resume().catch(() => {});
      else tried = 0;
      if (audible()) unmute();
    } catch (e) {
      failure = String(e?.message ?? e).slice(0, 80);
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (!audio) return;
    if (document.hidden) {
      setTimeout(() => { if (document.hidden) { audio.suspend(); silence?.pause(); } }, 1200);
    } else if (audio.state !== 'running') {
      audio.resume().catch(() => {});
    }
  });

  // For the sound panel: what the browser itself says about the output.
  let lastTime = 0, moving = false;
  const soundState = () => {
    if (!Context) return 'none';
    if (!audio) return 'waiting';
    moving = audio.currentTime > lastTime;
    lastTime = audio.currentTime;
    if (audio.state !== 'running') return `blocked ${audio.state}`;
    if (failure) return `file ${failure}`;
    if (!moving) return 'blocked clock';
    if ([...wanted].some(([n, v]) => v && !SAND.has(n) && !voices.get(n)?.ready)) return 'loading';
    return 'running';
  };
  const testTone = () => {
    if (!Context) return;
    if (!audio) open();
    audio.resume().catch(() => {});
    unmute();
    const t = audio.currentTime + 0.05;
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), at = t + i * 0.28;
      o.frequency.value = f;
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(0.35, at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, at + 1.2);
      o.connect(g);
      g.connect(audio.destination);
      o.start(at);
      o.stop(at + 1.3);
    });
  };

  // Single sounds of the games; only while sound is running anyway.
  const shot = (name, volume, rate, delay, pan = 0) => {
    if (!audio || audio.state !== 'running') return;
    const context = audio, at = context.currentTime + 0.02 + delay;
    load(name).then((buffer) => {
      if (context !== audio || context.currentTime > at + 1.5) return; // too late to belong to anything
      const s = context.createBufferSource(), g = context.createGain();
      s.buffer = buffer;
      s.playbackRate.value = rate;
      g.gain.value = volume;
      s.connect(g);
      const p = side(g, pan);
      s.onended = () => { g.disconnect(); p?.disconnect(); };
      s.start(Math.max(at, context.currentTime));
    }).catch(() => {});
  };
  const rate = (name, r) => {
    rates.set(name, r);
    voices.get(name)?.source?.playbackRate.setTargetAtTime(r, audio.currentTime, 0.4);
  };

  const pan = (name, value) => {
    pans.set(name, value);
    voices.get(name)?.panner?.pan.setTargetAtTime(value, audio.currentTime, 0.5);
  };

  let asking = false;
  const touched = () => {
    soundTouched();
    if (!onReading || answer || asking) return;
    asking = true;
    Motion.requestPermission().then((a) => { answer = a; listen(); }, () => {}).finally(() => { asking = false; });
  };
  for (const t of ['touchend', 'click', 'keydown']) addEventListener(t, touched, { capture: true, passive: true });

  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';

  window.sandDevice = {
    ios,
    sound,
    wake(on) { expected = on; },
    soundState,
    testTone,
    shot,
    rate,
    pan,
    hasMotion: !!Motion && touch && isSecureContext,
    startMotion(f) { onReading = f; listen(); },
    stopMotion() { onReading = null; listening = false; removeEventListener('devicemotion', read); },
    insets() {
      if (!probe.isConnected) document.body.append(probe);
      const s = getComputedStyle(probe);
      return [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat);
    },
    async share(file) {
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file] });
          return true;
        } catch (e) {
          if (e.name === 'AbortError') return true; // closed by the person
        }
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      return true;
    },
  };
}
