// Runs the sand simulation off the main thread. Every request carries an id
// and is answered in order; large buffers change owner instead of being copied.
importScripts('core.js');

const MAX_BUBBLES = 96, STRIDE = 7, SDF = 256 * 256, STATS = 20;
const engines = new Map();
const core = SandCore();
let C;

const withBytes = (bytes, f) => {
  const p = C._malloc(bytes.byteLength || 1);
  C.HEAPU8.set(bytes, p);
  const r = f(p);
  C._free(p);
  return r;
};
const bytesOf = (a) => new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
const grab = (p, n) => C.HEAPU8.slice(p, p + n);

function result(e) {
  const n = C._sc_grid(e), f = C._sc_field_size(e), p = C._malloc(4 * MAX_BUBBLES * STRIDE);
  const b = C._sc_bubbles(e, p, MAX_BUBBLES);
  const bubbles = C.HEAPF32.slice(p >> 2, (p >> 2) + b * STRIDE);
  C._sc_stats(e, p, STATS);
  const stats = C.HEAPF32.slice(p >> 2, (p >> 2) + STATS);
  C._free(p);
  return {
    grid: n, field: f, bubbles, stats,
    grains: grab(C._sc_grain_texture(e), n * n * 4),
    fields: grab(C._sc_field_texture(e), f * f * 4),
  };
}

const handlers = {
  // Builds and fills an engine, from a snapshot when there is a usable one.
  create(m) {
    let grid = m.grid, restored = false;
    if (m.snapshot) grid = withBytes(m.snapshot, (p) => C._sc_snapshot_grid(p, m.snapshot.length)) || grid;
    const e = C._sc_create(grid);
    engines.set(m.engine, e);
    withBytes(bytesOf(m.outline), (p) => C._sc_set_outline(e, p, m.outline.length / 2));
    withBytes(bytesOf(m.params), (p) => C._sc_set_params(e, p, m.params.length));
    if (m.snapshot) restored = withBytes(m.snapshot, (p) => C._sc_load(e, p, m.snapshot.length)) !== 0;
    if (!restored) C._sc_fill(e, m.amount, m.seed, m.gx, m.gy);
    C._sc_render(e);
    const s = C._sc_sdf(e) >> 2;
    return { ...result(e), restored, sdf: C.HEAPF32.slice(s, s + SDF) };
  },
  params(m) {
    const e = engines.get(m.engine);
    withBytes(bytesOf(m.params), (p) => C._sc_set_params(e, p, m.params.length));
  },
  sprinkle(m) {
    const e = engines.get(m.engine);
    withBytes(bytesOf(m.dabs), (p) => C._sc_sprinkle(e, p, m.dabs.length / 3, m.material, m.most));
  },
  stream(m) {
    const e = engines.get(m.engine);
    withBytes(bytesOf(m.params), (p) => C._sc_set_stream(e, p, m.params.length));
  },
  touch(m) { C._sc_touch(engines.get(m.engine), m.x, m.y, m.radius); },
  wind(m) { C._sc_set_wind(engines.get(m.engine), m.wind); },
  pace(m) { C._sc_set_pace(engines.get(m.engine), m.pace); },
  step(m) {
    const e = engines.get(m.engine);
    C._sc_step(e, m.ticks, m.gx, m.gy, m.omega, m.shake);
    C._sc_render(e);
    return result(e);
  },
  save(m) {
    const e = engines.get(m.engine), n = C._sc_save_size(e), p = C._malloc(n);
    const data = grab(p, C._sc_save(e, p, n));
    C._free(p);
    return { data };
  },
  dispose(m) {
    C._sc_destroy(engines.get(m.engine));
    engines.delete(m.engine);
  },
};

onmessage = async (ev) => {
  const m = ev.data;
  try {
    C ??= await core;
    const r = handlers[m.type](m) ?? {};
    r.id = m.id;
    postMessage(r, Object.values(r).filter((v) => ArrayBuffer.isView(v)).map((v) => v.buffer));
  } catch (error) {
    postMessage({ id: m.id, error: String(error) });
  }
};
