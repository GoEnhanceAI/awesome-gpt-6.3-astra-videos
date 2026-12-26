# Here's a space video which i made using Antigravity

Here's a space video which i made using Antigravity

[![Video preview](../previews/AiwithVinay-000274.jpg)](https://video.twimg.com/amplify_video/2136777355813359616/vid/avc1/1080x1920/CZF6oJkOt3xf-GfF.mp4)

[@AiwithVinay on X](https://x.com/AiwithVinay/status/2136820579349000274) · [MP4](https://video.twimg.com/amplify_video/2136777355813359616/vid/avc1/1080x1920/CZF6oJkOt3xf-GfF.mp4) · [Prompt source / 来源](https://x.com/AiwithVinay/status/2136820579349000274)

## Original prompt / 提示词原文

```text
You are an elite 3D Creative Technologist, GLSL Shader Artist, Sound Designer, and Remotion/Three.js Motion Director.

Build a 100% original, cinema-grade, 9:16 vertical 3D space explainer video (1080x1920, 60 FPS) completely from scratch using code—no external reference images, no stock video, and no pre-rendered clips. Handle everything end-to-end inside the current workspace: science breakdown, voiceover scripting, AI voice generation, word-level timestamp syncing, procedural sound design, original 3D WebGL/GLSL scene creation, dynamic cinematic camera movement, subtitles, self-verification, and final MP4 rendering.

====================================================================
1. SPACE TOPIC (REPLACE THE PLACEHOLDER BELOW)
====================================================================
TOPIC: [ENTER YOUR SPACE TOPIC HERE]

====================================================================
2. SCRIPTING & 5-ACT NARRATIVE STRUCTURE
====================================================================
Based on the TOPIC above, write a tight, high-retention 35–50 second documentary voiceover script structured into 5 distinct visual acts:
- **Act 1 (The Hook & Scale):** Open with an immediate, mind-blowing hook that establishes the cosmic scale or "what if" premise.
- **Act 2 (The Mechanism / Trigger):** Introduce the key physics, event, or comparison with crisp visual contrast.
- **Act 3 (The Turning Point):** Escalate the drama with a concrete number, timestamp, distance, or physical transformation.
- **Act 4 (Close-Up Impact):** Bring the camera right into the action—intense detail, extreme scale, or dramatic orbital proximity.
- **Act 5 (Resolution + Funny Ending):** Pull back into a haunting, wide cosmic shot and close with a short, dry, witty/funny final punchline that fits the topic.

====================================================================
3. ORIGINAL 3D VISUAL DIRECTION (100% PROCEDURAL CODE)
====================================================================
Design a completely original, ultra-high-quality 3D space world tailored to the TOPIC with an IMAX / Unreal Engine 5 / Octane Render aesthetic:
- **Cosmos:** Deep pitch-black space (`#020308`) with a true 3D multi-depth parallax starfield, subtle procedural volumetric nebula dust, and realistic post-processing bloom.
- **No Flat WebGL Look:** Every celestial body, ring, atmosphere, wave, or particle system must use custom GLSL `ShaderMaterial` with physically plausible Fresnel atmosphere rims, procedural surface detail (fBm/simplex noise), dynamic lighting, specular highlights, and additive volumetric glow.
- **True 3D Camera Movement:** Do NOT use static locked-off shots. Choreograph continuous, sweeping 3D camera moves—orbital flybys, dramatic dolly-ins, dynamic tracking sweeps, and wide pull-backs—so the viewer feels inside a real 3D universe.
- **Dynamic HUD Telemetry:** Include sleek, ultra-minimal monospace HUD readouts tailored to the topic (live counters, distances, speeds, temperatures, decibels, or mission timers) that animate in sync with the narration.

====================================================================
4. TECH STACK & END-TO-END AUTOMATION
====================================================================
1. **Voiceover & Word Timestamps (Python `edge-tts`):**
   - Write and run `scripts/generate_voice.py` using `edge-tts` with a deep, calm, engaging documentary male voice (e.g., `en-US-ChristopherNeural` or `en-US-AndrewNeural`, rate `-3%`, pitch `-2Hz`).
   - Generate `public/audio/voiceover.mp3` AND `public/audio/timestamps.json` containing exact word-level start/end times and total audio duration.
   - Automatically drive Remotion's `durationInFrames` from the exact voiceover length + 1.5 seconds of dramatic breathing room at the end.

2. **Procedural Sound Design & Audio Mastering (Python `numpy`/`scipy` + `ffmpeg`):**
   - Write and run `scripts/generate_sfx.py` to procedurally synthesize cinema-grade layered SFX locked to `timestamps.json` and matched to the 5 acts of the TOPIC:
     * Sub-bass cosmic drones, atmospheric hums, and risers.
     * Topic-specific procedural effects (e.g., solar roar, vacuum cut, bass drops, crystalline whooshes, impact rumbles, or particle shimmers) timed to the exact words in `timestamps.json`.
     * A clean drop into eerie silence or a subtle comedic beat/SFX right on the funny closing line.
   - Mix `voiceover.mp3` + `sfx.wav` with clean ducking (voiceover loud and crystal clear at -14 LUFS; SFX sitting comfortably underneath) into `public/audio/master_mix.wav`.

3. **3D Engine & Video Renderer (Remotion + `remotion/three` + Three.js + GLSL):**
   - Drive ALL animations, shaders, particles, HUD counters, and camera paths deterministically from Remotion's `useCurrentFrame()` and `interpolate()` (NEVER use `https://t.co/QOMcLQJwJD()` or `useFrame` delta time, ensuring zero stutter in headless rendering).
   - Build custom GLSL shaders for every primary hero object, energy effect, atmosphere, or physics simulation required by the TOPIC, ensuring smooth real-time transitions between all 5 acts synced to `timestamps.json`.

====================================================================
5. SUBTITLES & VISUAL POLISH
====================================================================
- Render clean, high-contrast documentary captions in the lower-middle safe zone (well above the bottom 15% Reels/Shorts UI area).
- Use word-by-word active highlighting synced to `timestamps.json` (bold modern sans-serif like Inter/Montserrat, white text with soft golden highlight `#ffd166` on active/key words and crisp dark drop shadow).
- Keep all HUD graphics minimal, sleek, and unobtrusive so the 3D space visuals remain the star.

====================================================================
6. SELF-VERIFICATION & FINAL RENDER (MANDATORY)
====================================================================
Do NOT stop after writing code. Run the complete pipeline automatically:
1. Install all required Node and Python packages (`remotion`, `remotion/three`, `three`, `edge-tts`, `numpy`, `scipy`, etc.).
2. Run `generate_voice.py` and `generate_sfx.py` and verify `public/audio/master_mix.wav` and `timestamps.json` exist and are non-empty.
3. Render 5 verification still frames using `npx remotion still` (one from the peak of each of the 5 Acts) into `preview_frames/`.
4. Visually inspect all 5 rendered still frames to check for black screens, flat lighting, clipped planets, broken shaders, or overlapping text—and refine the code/shaders until every frame looks genuinely cinematic.
5. Render the final 1080x1920 60 FPS video with full audio to `./out/<topic_slug>.mp4` using H.264 (`--codec=h264`, CRF 18).
6. Confirm the final file exists, verify its duration and resolution, and report the exact output path.

Go to chatgpt or any ai model ask him to provide you amazing facts about Space and you get the topics now just enter the topic and send this prompt to your coding agent like astra 6.3 or claude opus 5.6
```

<a href="../README.md">English</a> · <a href="../README.es.md">Español</a> · <a href="../README.pt.md">Português</a> · <a href="../README.ja.md">日本語</a> · <a href="../README.ko.md">한국어</a> · <a href="../README.de.md">Deutsch</a> · <a href="../README.fr.md">Français</a> · <a href="../README.it.md">Italiano</a> · <a href="../README.tr.md">Türkçe</a> · <a href="../README.ru.md">Русский</a> · <a href="../README.zh-CN.md">简体中文</a> · <a href="../README.zh-TW.md">繁體中文</a>
