// Keeps the whole app on the device, so that it starts without internet.
// tool/build_web.sh fills in version and file list with a checksum for each.
const CACHE = 'sandscape-510c883edc1d';
const FILES = {"assets/AssetManifest.bin": "f12d4ab2dacd1456", "assets/AssetManifest.bin.json": "c595b8a9cf1dccee", "assets/FontManifest.json": "9e5ef6e7a0d5fafe", "assets/NOTICES": "33c37913fe8b8d39", "assets/assets/fonts/CormorantGaramond_300Light.ttf": "f025294a22776f9e", "assets/assets/fonts/CormorantGaramond_300Light_Italic.ttf": "5ececa3c744c97f0", "assets/assets/fonts/CormorantGaramond_400Regular.ttf": "7b99138ffa3baab8", "assets/assets/fonts/Jost_300Light.ttf": "32b3013c63114ba7", "assets/assets/fonts/Jost_400Regular.ttf": "5a2728ff94598c00", "assets/assets/fonts/Jost_500Medium.ttf": "07aebfbb345c3e5f", "assets/assets/fonts/OFL-CormorantGaramond.txt": "60700d351cac4650", "assets/assets/fonts/OFL-Jost.txt": "1af3438a4d5f0ed2", "assets/assets/worlds/amethyst.webp": "12dbbe5601ec8a4a", "assets/assets/worlds/ancient_earth.webp": "27af9b9094f6a394", "assets/assets/worlds/arctic_silence.webp": "b0d870832045869b", "assets/assets/worlds/cosmic_nebula.webp": "45af3c897e38e8c5", "assets/assets/worlds/deep_ocean.webp": "b2a365d34923a947", "assets/assets/worlds/enchanted_forest.webp": "8324750e3b873237", "assets/assets/worlds/golden_desert.webp": "81632f7692b65542", "assets/assets/worlds/moon_dust.webp": "d380cdcb9d5f9024", "assets/assets/worlds/northern_lights.webp": "cc6d6e1a15fbb51e", "assets/assets/worlds/obsidian_gold.webp": "ebfe907ed6efeefe", "assets/assets/worlds/rose_quartz.webp": "b9a7f44256253ff7", "assets/assets/worlds/volcanic_earth.webp": "a776d02f6409ed72", "assets/fonts/MaterialIcons-Regular.otf": "f6798eced13c91a1", "assets/fonts/fallback/Roboto-Regular.ttf": "79e851404657dac2", "assets/packages/material_ui/shaders/ink_sparkle.frag": "2dca5ab93d4ec29e", "assets/packages/wakelock_plus/assets/no_sleep.js": "726c644cda17bf27", "assets/shaders/bubble.frag": "11b28aa4a98639d3", "assets/shaders/ink_sparkle.frag": "2dca5ab93d4ec29e", "assets/shaders/room.frag": "008780154d5e5805", "assets/shaders/sand.frag": "624b2afbfc5dfdfa", "assets/shaders/stretch_effect.frag": "ab412f07a5b9b50b", "audio/ambient.mp3": "5650c341c9fc5a78", "audio/bow45.mp3": "a6b8dc751c5b6f80", "audio/bow52.mp3": "31022be066958fff", "audio/bow59.mp3": "1f0ce2243b3a8a3d", "audio/breath57.mp3": "ac0a9571adc07a25", "audio/breath64.mp3": "e57cfe4603d19dbf", "audio/choir57.mp3": "7db5e47d01ee4e3b", "audio/choir64.mp3": "45aa037050cbe5b0", "audio/crystal74.mp3": "a91b374c01b8c013", "audio/crystal81.mp3": "39048a156973566a", "audio/dive.mp3": "7472eefafff6935a", "audio/dust.mp3": "8d92960eb69fcbf0", "audio/flakes.mp3": "d1c137ad3220a286", "audio/forest.mp3": "efcd978460bac905", "audio/gems.mp3": "3d4bd3b0b394e6a3", "audio/glass.mp3": "c6753713e4a36395", "audio/grit.mp3": "351e095376d092f7", "audio/gust.mp3": "0bb8525263509a6e", "audio/padmaj50.mp3": "4f029f3499e9f7cb", "audio/padmin50.mp3": "f38bd9635c55f17c", "audio/padsus50.mp3": "36f750cd36cee4e5", "audio/pan50.mp3": "0f351900ab8463a6", "audio/pan57.mp3": "738b4ac9ca983cc6", "audio/pan62.mp3": "da3831702d5ea308", "audio/pan69.mp3": "f1664643b7adaf7f", "audio/piano50.mp3": "bb7920c1b109a025", "audio/piano57.mp3": "ee200e86c8c3eff1", "audio/piano62.mp3": "3662b3c96c813a35", "audio/piano69.mp3": "a55929395c7bd76d", "audio/piano76.mp3": "9ef91db83c752110", "audio/ping.mp3": "433afa28ece31933", "audio/rain.mp3": "7a10198bc2c071cc", "audio/sand.mp3": "218805726a736065", "audio/sea.mp3": "fcf80ea93cc7a6e0", "audio/shatter.mp3": "0b5e8a1cc23ba848", "audio/slide.mp3": "a2042dcac074a39e", "audio/swell.mp3": "8f801a162c73a788", "audio/swirl.mp3": "f4f1146b9fde4414", "audio/water.mp3": "de8d82dace522208", "audio/wind.mp3": "352d6b79785f5676", "canvaskit/canvaskit.js": "4719b51c8e2a4e23", "canvaskit/canvaskit.wasm": "f3c2ff164f324217", "device.js": "f261b1138fa16963", "engine/core.js": "1a15de80fa380f95", "engine/core.wasm": "3529e62ed614dfab", "engine/worker.js": "2bbeb35feca14cdb", "favicon.png": "dde14c8da10a32cd", "flutter.js": "d2e7708f08b4a5b2", "flutter.js.map": "c8f1de3ab2e18aff", "flutter_bootstrap.js": "0730b50bfb8fab49", "icons/icon-180.png": "9974a922ffc1b86d", "icons/icon-192.png": "dde14c8da10a32cd", "icons/icon-512-maskable.png": "1b8eed2f4bb1546d", "icons/icon-512.png": "1b8eed2f4bb1546d", "./": "30c5bdc916d739dd", "main.dart.js": "d19d453e959bff26", "manifest.json": "b3820458017c52db", "version.json": "46d8a802f4d56be7"};
const LIST = '__files';

const sum = async (body) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', body))].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);

/// What an earlier version already brought along: checksum -> response.
const known = async () => {
  const out = new Map();
  for (const k of await caches.keys()) {
    if (!k.startsWith('sandscape-') || k === CACHE) continue;
    const c = await caches.open(k), list = await (await c.match(LIST))?.json();
    for (const [name, hash] of Object.entries(list ?? {})) out.set(hash, () => c.match(name));
  }
  return out;
};

// Only what has changed is loaded, and only a complete set of files that belong
// together takes over; otherwise the old version stays and it is tried again.
addEventListener('install', (e) => e.waitUntil((async () => {
  const c = await caches.open(CACHE), old = await known(), names = Object.keys(FILES);
  const one = async (name) => {
    let r = await old.get(FILES[name])?.();
    if (!r) {
      r = await fetch(new Request(name, { cache: 'reload' }));
      if (!r.ok || await sum(await r.clone().arrayBuffer()) !== FILES[name]) throw new Error(`${name} does not fit`);
    }
    await c.put(name, r);
  };
  try {
    await Promise.all(Array.from({ length: 6 }, async () => { while (names.length) await one(names.shift()); }));
  } catch (error) {
    await caches.delete(CACHE);
    throw error;
  }
  await c.put(LIST, new Response(JSON.stringify(FILES)));
  await skipWaiting();
})()));

addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('sandscape-') && k !== CACHE) await caches.delete(k);
  await clients.claim();
})()));

addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    return (await c.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === 'navigate' && await c.match('./')) ?? fetch(e.request);
  })());
});
