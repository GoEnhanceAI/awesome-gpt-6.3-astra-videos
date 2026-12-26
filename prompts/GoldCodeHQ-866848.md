# A live volcanic surge, snapping bridge cables, twin cryo-jet cannons, and evacuation phys…

A live volcanic surge, snapping bridge cables, twin cryo-jet cannons, and evacuation phys…

[![Video preview](../previews/GoldCodeHQ-866848.jpg)](https://video.twimg.com/ext_tw_video/2136484832171450368/pu/vid/avc1/1920x1080/V7ND1ETml708Jr9k.mp4?tag=14)

[@GoldCodeHQ on X](https://x.com/GoldCodeHQ/status/2136484874101866848) · [MP4](https://video.twimg.com/ext_tw_video/2136484832171450368/pu/vid/avc1/1920x1080/V7ND1ETml708Jr9k.mp4?tag=14) · [Prompt source / 来源](https://x.com/GoldCodeHQ/status/2136484878124245301)

## Original prompt / 提示词原文

```text
Build VOLCANO BRIDGE SURGE, a photoreal, zero-CDN interactive 3D volcanic eruption, lava surge, and suspension-bridge evacuation physics game running live in Three.js WebGL2, featuring a cohesive blue-hour twilight caldera environment, dark-mirror volcanic fjord reflections, multi-scale GPU raymarched volumetric ash and flash-steam plumes, dynamic fissured basalt lava cooling, snapping steel suspension cables, an active cyan thermal-coolant diversion barrier, playable convoy evacuation loop, pause-and-orbit inspection, 0.25x slow-motion, and layered procedural stereo WebAudio (~-14 LUFS).

### Visual Direction & Blue-Hour Twilight Caldera Palette (ZERO Pitch-Black Void)
- Atmospheric blue-hour alpine twilight volcanic caldera: custom GLSL twilight sky dome blending deep cobalt-indigo zenith (`#091730`) to steel-cerulean horizon (`#1e446b`) with a pale silver-blue twilight rim (`#6ea3cc`), subtle high stars, a crisp silver-ivory crescent moon (`#fffcf0`) reflecting cleanly across the fjord below, and layered rim-lit volcanic caldera peaks extending ~420m so every orbit angle has rich world depth.
- Cool wet basalt & slate geological palette ONLY for terrain and bridge masonry: sculpted stratified dark basalt canyon walls, columnar basalt cliffs, talus ledges, and wet shoreline rims (`#1c2a3c` to `#6c8299`), richly illuminated by twilight cobalt skylight and moon rim-lighting so rock walls, caldera mist, and fjord water never collapse into a pitch-black void.
- Sharp warm-vs-cool contrast:
  - **Molten Lava Surge & Breached Caldera Notch:** Incandescent magma (`#d93806` -> `#ff7218` -> `#ffd452` -> `#fff1b8` white-hot core) streaming out of the breached caldera crater notch down a sculpted basalt gorge into the fjord beneath the bridge, dynamically skinning over with cracked dark cooled basalt crust plates (`#1a222d`) and glowing orange convection fissures.
  - **Cyan Thermal-Coolant Gate & Cool Bridge Lighting:** Luminous ice-cyan thermal-coolant barrier beams and pressurized cryo-mist jets (`#2ae2ff` -> `#a6f8ff`) fired from twin diversion pylons flanking the upstream bridge approach, crisp cyan/blue emergency roof beacons, cool-toned evacuation vehicles with bright white headlights & red taillights, and warm sodium-amber bridge streetlamps (`#ffbe55`).
- `ACESFilmicToneMapping` with balanced exposure (~1.10) and controlled additive glow halos (zero washed-out full-screen bloom blowout) so basalt relief, steel bridge trusses, and the silver moon stay razor sharp.

### Instant Frame 0 Hook (Zero Splash Screen, Zero Fade-In)
- Open immediately in a dramatic elevated 3/4 twilight establishing vista (`HERO`) framing the breached glowing caldera crater notch and towering ash plume on the upper-left/mid-background, the dark-mirror volcanic fjord channel sweeping diagonally across the center, and the lit two-tower suspension steel-truss highway bridge spanning the foreground-right with evacuation convoy vehicles actively crossing.
- At Frame 0, the crisis is ALREADY live: molten lava is surging down the basalt channel toward the fjord and bridge piers, multi-scale pyroclastic ash plumes billow into the cobalt twilight sky, glowing embers and tumbling crusted basalt bombs arc over the reflective water, and cool-toned vehicles race across the lit bridge deck. Zero splash screen, zero start gate, zero fade-in.

### Core 3D Systems & Real-Time Physics
1. **Sculpted Volcanic Caldera Gorge & Dark-Mirror Fjord Water:**
   - High-resolution procedural caldera terrain (~460m x 360m) carving a steep breached crater rim and curved basalt lava chute descending into a deep flooded volcanic fjord channel crossed by the suspension bridge, flanked by columnar basalt cliff buttresses and distant alpine ridges.
   - Multi-band triplanar/slope GLSL rock shader with stratified basalt layers, glowing geothermal fissure hints near the crater notch, and dynamic shoreline heat/wetness darkening along the fjord channel.
   - **Dark-Mirror Fjord Water (`y = 0`):** Custom GLSL reflective water shader featuring multi-directional capillary ripples, expanding circular impact rings where basalt lava bombs and coolant spray hit the water, crisp real-time Fresnel reflections of the cobalt twilight sky, silver crescent moon, suspension bridge towers, sodium lamps, glowing lava notch, and cyan coolant barrier beams, plus a localized boiling steam/glow interface where lava plunges into the fjord.
2. **Dynamic Molten Lava Surge & Cooling Basalt Crust (ZERO Isotropic Voronoi):**
   - Continuous displaced 3D lava flow surface cascading from the crater breach down the stepped basalt channel and spreading across a surging bore front toward the bridge piers.
   - **Do NOT use isotropic Voronoi/Worley cell webbing.** Author a directional velocity-stretched multi-octave FBM shader (`4:1` to `8:1` stretch along flow streamlines across rotated octaves) driving incandescent magma core temperature, dark fissured cooling basalt crust plates (`#1a222d`) cracking open over orange-yellow veins, and dramatic **dynamic cooling state** when the Coolant Gate engages: a visible cyan-to-slate cooling wave sweeps across the lava front, chilling glowing magma into steaming dark basalt crust!
3. **Sculpted Suspension / Cable-Stayed Steel-Truss Highway Bridge & Cable-Snap Physics:**
   - Spanning the fjord (~140m clear span, road deck at `y = 15.0m` above fjord water):
     - Two sculpted twin-leg steel-and-concrete pylon towers (`~44m` tall) anchored on concrete caisson piers with cross-beams, maintenance catwalks, and red/cyan aviation beacons.
     - Main catenary suspension cables + individual tensioned vertical/diagonal suspender cables, sculpted open steel deck-truss girders, concrete road deck with raised barrier curbs, crisp center lane dashes (offset `>= 0.06m` vertically to guarantee zero coplanar z-fighting), guardrails, sodium-amber streetlights, and twin upstream **Cyan Coolant Diversion Pylons** mounted on protective pier dolphins.
   - **Cable Snap & Deck Buckling Physics:**
     - Under high lava surge pressure (`#btn-surge` or peak thermal wave impact), individual suspension cables visibly redden/heat at peak tension, whip, and **snap** sequentially, launching incandescent orange-white steel-shear spark arcs (`#ffaa33` -> `#fff4cf`), while affected bridge deck truss sections visibly sag, twist, and oscillate realistically. Keep convoy lanes drivable while `integrity > 0%`; at `0%` integrity, trigger dramatic central span collapse!
4. **Evacuation Convoy Vehicles:**
   - 5 distinct multi-part cool-toned vehicles (white emergency ambulance, slate-blue utility truck, silver SUV, cyan-and-white patrol cruiser with flashing lightbars, dark-teal rescue truck) with articulated wheels, cabs, windows, bright headlights casting forward light pools on the road deck, and red taillights.
   - Vehicles continuously drive across the bridge toward the east safe abutment; each vehicle that clears the far abutment increments `SAVED` and spawns a fresh convoy unit on the west approach, visibly reacting (suspension bounce/braking) when nearby cables snap or deck sections vibrate!
5. **Multi-Scale GPU Raymarched Volumetric Plumes & Power-Law Particle Variety (ZERO 2D Sprites):**
   - **Do NOT use `THREE.Sprite` or flat billboard textured alpha quads** anywhere for ash, smoke, mist, or steam.
   - Implement real WebGL2 GLSL 3D volumetric raymarching volumes (the towering caldera eruption ash column, lava-channel thermal updrafts, and dense cool-white/cyan flash-steam clouds erupting whenever the Cyan Coolant Gate hits molten lava). Each volume raymarches 16 to 22 jittered steps using **multi-scale 3D FBM curl noise** (3+ spatial octaves + domain warping for irregular asymmetric billowing lobes — zero repetitive identical spheres or puffs!), Beer-Lambert extinction, dual-source scattering (cool cobalt twilight skylight + magma underglow + cyan coolant bounce), and smooth analytical boundary/terrain fades.
   - **Power-Law Varied Instanced Particle Systems** breaking up all particle uniformity:
     - Micro incandescent embers & sparks (thousands of elongated velocity-aligned glowing spark streaks rising in curl-noise updrafts)
     - Medium glowing cinders & lapilli
     - Large tumbling crusted basalt lava bombs (custom irregular angular sculpted rock meshes with dark basalt shells and glowing orange crack seams, arcing parabolically from the caldera over the fjord and spawning water splash rings on impact!)
     - Bright orange-white steel-shear spark bursts at snapping bridge cable joints
     - Pressurized cyan-white water-mist droplet streams emitted by the Coolant Gate cannons.
6. **Cyan Thermal-Coolant Gate / Diversion Barrier (`#btn-coolant`):**
   - Clicking `COOLANT GATE` activates twin armored diversion pylons flanking the bridge approach, projecting shimmering **cyan energy containment fins + high-velocity pressurized cryo-water-mist curtains** across the lava channel.
   - Visibly slows and chills the approaching molten surge front into dark steaming fissured basalt crust, erupts towering cool-white/cyan volumetric flash-steam plumes, cools stressed bridge cables, and protects bridge structural integrity!

### Playable Game Loop, Compact Mobile-Legible HUD & Controls
- **Playable Objective & Win/Fail Loop:**
  - Survive the **30.0s Peak Eruption** countdown while evacuating as many convoy vehicles as possible (`SAVED`) and holding **Bridge `INTEGRITY > 0%`** by firing `COOLANT GATE` against incoming `SURGE` waves.
  - Display a clean non-blocking top status pill on completion (`CONVOY EVACUATED · BRIDGE HELD` or `BRIDGE BREACHED · RETRY`) with instant `RESET` (`#btn-reset`), never darkening or blocking the 3D scene.
- **Minimal High-Contrast Top-Left HUD (Mobile-Legible):**
  - Compact dark-slate translucent card (`#071422e8`) pinned tightly to top-left so `>85%` of the 3D viewport stays open. System font stack only (`system-ui` / `ui-monospace`).
  - Header line: `VOLCANO BRIDGE SURGE` + crisp status badge (`SURGE ACTIVE` / `COOLANT GATE` / `PAUSED · 3D ORBIT`) + countdown (`30.0s`).
  - Show **ONLY 3 bold high-contrast metrics** visibly (`13px` uppercase labels, `24px` bold tabular monospace numerals): **`FPS`**, **`INTEGRITY`** (`%`), and **`SAVED`** (`count`).
- **Bottom Compact Control Dock (use exact DOM IDs below):**
  - `#btn-surge` — `SURGE` (unleashes an immediate caldera eruption surge wave, parabolic basalt bomb volley, and bridge cable stress pulse)
  - `#btn-coolant` — `COOLANT GATE` (toggles cyan thermal-coolant barrier beams & pressurized flash-steam cooling across the channel; `aria-pressed="true|false"`)
  - `#btn-slowmo` — `0.25x` (`0.25x` / `1.0x` slow-motion toggle; scales simulation dt, particles, plumes, vehicles, and WebAudio pitch/filter)
  - `#btn-pause` — `PAUSE` (`PAUSE` / `RESUME` freezing physics, lava flow, particles, plumes, vehicles, and timer mid-motion while keeping full 3D `OrbitControls` drag/zoom live; shows `PAUSED · 3D ORBIT` pill)
  - `#btn-camera` — `CAMERA` (cycles `HERO` -> `BRIDGE` -> `CALDERA` -> `AERIAL` with smooth easing, yielding immediately to user pointer/wheel drag)
  - `#btn-audio` — `AUDIO` (mute/unmute toggle, `aria-pressed="true|false"`)
  - `#btn-reset` — `RESET` (cleanly resets sim, bridge, cables, lava surge, coolant gate, vehicles, particles, plumes, and timer to Frame 0 mid-crisis state)
- Tiny single-line hotkey legend along the bottom edge: `Space Pause · S Slow-Mo · G Coolant · E Surge · C Camera · R Reset`.
- Expose read-only debug object `window.__VBS_DEBUG__` returning `{ mode, t, fps, integrity, saved, timer, surgeLevel, coolantActive, snappedCables, waveFrontZ, paused, slowMo, cameraPreset, cameraPos, cameraTarget, triangles, drawCalls, audioReady }`.

### Synchronized Procedural Stereo WebAudio (Zero External Files)
- Synthesize 100% locally via Web Audio API:
  - Volcanic caldera reverb bus (`ConvolverNode` stereo impulse response ~2.8s with canyon rock early reflections + diffuse tail).
  - Continuous sub-tectonic caldera rumble (28–75 Hz layered oscillators + filtered noise) + crackling viscous lava flow roar (stereo-modulated bandpass noise + randomized magma crust crackle pops).
  - Taut steel suspension-cable metallic tension groans (detuned resonant modes) + **exact frame-synced metallic snapping twangs & spark crackles** whenever a bridge cable snaps.
  - Pressurized **cyan coolant-gate flash-steam hiss** & cryo-barrier harmonic hum scaling with active cooling contact.
  - Stereo-panned ember pops, arcing basalt bomb whooshes, and fjord water splash impacts.
  - Smooth `0.25x` slow-motion low-pass pitch drop and dreamy muted reverb echo tail during `PAUSED · 3D ORBIT` (never dead silence).
  - Decisive finale sting on major surge/save climax.
  - Master dynamics bus (`DynamicsCompressorNode` + soft limiter) targeting crisp **`-14.0 LUFS`** integrated loudness (`<= -1.5 dBFS` true peak) and zero clipping.
- Arm audio cleanly on load and auto-resume safely on first pointer/key gesture or autoplay-unlocked contexts.

### Rendering, Precision & Stability Requirements
- Camera frustum `near = 0.8`, `far = 1600` for high 24-bit depth precision.
- ZERO coplanar overlapping faces anywhere (offset road markings, curbs, pylons, lava channel lips, and water boundaries by `>= 0.06m` to eliminate z-fighting and pixel flicker).
- Tuned `PCFSoftShadowMap` (2048x2048) with `shadow.bias = -0.0005`, `shadow.normalBias = 0.07`, and tight shadow frustum covering the bridge, towers, vehicles, and lava chute.
- Use `InstancedMesh` and shared procedural geometries/materials so rendering runs effortlessly at high FPS (`120+ FPS` desktop WebGL2, `>= 60 FPS` minimum).
- Zero external CDNs, zero Google Fonts, zero network requests, zero runtime errors or console warnings.

Environment note:
- Your isolated workspace directory is: `C:\Users\samue\Desktop\X Account\volcano_bridge_surge`
- `package.json` has `three` (`0.172.0`) and `vite` (`6.2.0`) preinstalled locally in `node_modules` (zero-CDN; do not use external CDNs, external fonts, or network assets).
- Do NOT modify or delete anything inside `capture/`.
- Stay strictly inside `C:\Users\samue\Desktop\X Account\volcano_bridge_surge`. Do not read, reference, or modify any files outside it.
- Finish with a built production bundle in `dist/` (run `npm.cmd run build` and verify it succeeds cleanly with zero build errors and verify all JS modules parse cleanly with zero syntax errors).
```

<a href="../README.md">English</a> · <a href="../README.es.md">Español</a> · <a href="../README.pt.md">Português</a> · <a href="../README.ja.md">日本語</a> · <a href="../README.ko.md">한국어</a> · <a href="../README.de.md">Deutsch</a> · <a href="../README.fr.md">Français</a> · <a href="../README.it.md">Italiano</a> · <a href="../README.tr.md">Türkçe</a> · <a href="../README.ru.md">Русский</a> · <a href="../README.zh-CN.md">简体中文</a> · <a href="../README.zh-TW.md">繁體中文</a>
