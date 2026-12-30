// Keeps the whole app on the device, so that it starts without internet.
// tool/build_web.sh fills in version and file list.
const CACHE = 'sandscape-c503c8f1ac31';
const FILES = ["assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/fonts/CormorantGaramond_300Light.ttf", "assets/assets/fonts/CormorantGaramond_300Light_Italic.ttf", "assets/assets/fonts/CormorantGaramond_400Regular.ttf", "assets/assets/fonts/Jost_300Light.ttf", "assets/assets/fonts/Jost_400Regular.ttf", "assets/assets/fonts/Jost_500Medium.ttf", "assets/assets/fonts/OFL-CormorantGaramond.txt", "assets/assets/fonts/OFL-Jost.txt", "assets/assets/worlds/amethyst.webp", "assets/assets/worlds/ancient_earth.webp", "assets/assets/worlds/arctic_silence.webp", "assets/assets/worlds/cosmic_nebula.webp", "assets/assets/worlds/deep_ocean.webp", "assets/assets/worlds/enchanted_forest.webp", "assets/assets/worlds/golden_desert.webp", "assets/assets/worlds/moon_dust.webp", "assets/assets/worlds/northern_lights.webp", "assets/assets/worlds/obsidian_gold.webp", "assets/assets/worlds/rose_quartz.webp", "assets/assets/worlds/volcanic_earth.webp", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/packages/wakelock_plus/assets/no_sleep.js", "assets/shaders/bubble.frag", "assets/shaders/ink_sparkle.frag", "assets/shaders/room.frag", "assets/shaders/sand.frag", "assets/shaders/stretch_effect.frag", "audio/ambient.mp3", "audio/bow45.mp3", "audio/bow52.mp3", "audio/bow59.mp3", "audio/breath57.mp3", "audio/breath64.mp3", "audio/choir57.mp3", "audio/choir64.mp3", "audio/crystal74.mp3", "audio/crystal81.mp3", "audio/dive.mp3", "audio/dust.mp3", "audio/flakes.mp3", "audio/forest.mp3", "audio/gems.mp3", "audio/glass.mp3", "audio/grit.mp3", "audio/gust.mp3", "audio/padmaj50.mp3", "audio/padmin50.mp3", "audio/padsus50.mp3", "audio/pan50.mp3", "audio/pan57.mp3", "audio/pan62.mp3", "audio/pan69.mp3", "audio/piano50.mp3", "audio/piano57.mp3", "audio/piano62.mp3", "audio/piano69.mp3", "audio/piano76.mp3", "audio/ping.mp3", "audio/rain.mp3", "audio/sand.mp3", "audio/sea.mp3", "audio/shatter.mp3", "audio/slide.mp3", "audio/swell.mp3", "audio/swirl.mp3", "audio/water.mp3", "audio/wind.mp3", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "device.js", "engine/core.js", "engine/core.wasm", "engine/worker.js", "favicon.png", "flutter.js", "flutter.js.map", "flutter_bootstrap.js", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512-maskable.png", "icons/icon-512.png", "./", "main.dart.js", "manifest.json", "version.json"];

addEventListener('install', (e) => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })));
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
