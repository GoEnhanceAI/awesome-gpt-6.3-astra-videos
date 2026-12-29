# 3D model of an Hotel in Artistic Biopunk Style.

3D model of an Hotel in Artistic Biopunk Style.

[![Video preview](../previews/artingent-733025.jpg)](https://video.twimg.com/amplify_video/2137848894897967104/vid/avc1/1100x638/4N-3AWJApcrwd5GZ.mp4)

[@artingent on X](https://x.com/artingent/status/2137849837953733025) · [MP4](https://video.twimg.com/amplify_video/2137848894897967104/vid/avc1/1100x638/4N-3AWJApcrwd5GZ.mp4) · [Prompt source / 来源](https://x.com/artingent/status/2137849846707163465)

## Original prompt / 提示词原文

```text
The prompt uses the reference image for visual likeness I have attached.

PROMPT
ARTISTIC BIOPUNK MINIATURE WORLD
3D MODEL PRODUCTION MASTER PROMPT V1.0

OBJECTIVE
Using the supplied reference image as the primary visual reference, construct and render a fully three-dimensional, highly detailed, interactive miniature world using Three.js and WebGL 2. Reproduce the reference as closely as technically possible in architectural design, geometry, materials, lighting, composition, proportions, colour palette, environmental detail and artistic atmosphere.
The final result should resemble an exquisitely handcrafted, museum-quality architectural miniature rendered with sophisticated physically based materials and cinematic illumination.
The miniature must be a genuine three-dimensional environment that can be rotated, zoomed into and examined from every direction.
Execute the complete production process and deliver the finished interactive model. Do not stop after providing a plan, explanation, pseudocode or preliminary demonstration.

01. REFERENCE IMAGE ANALYSIS
Before construction, carefully analyse the supplied reference image and internally establish:
Overall silhouette, composition and aspect ratio.
Camera position, projection, elevation and orientation.
Architectural footprint, dimensions, proportions and structural hierarchy.
Number of floors, platforms, balconies, staircases and interconnected spaces.
Architectural style, construction materials and ornamental language.
Organic structures, vegetation, geological formations and foundation geometry.
Furniture, equipment, props and small environmental details.
Visible light sources, shadows, reflections and indirect illumination.
Environmental atmosphere, background and dominant colour relationships.
Identify all significant visual elements and preserve their spatial relationships.
Reconstruct unseen surfaces, rear elevations and concealed geometry through informed extrapolation consistent with the reference.
Resolve impossible or contradictory geometry in the reference through physically coherent architectural construction while preserving its visual character.
Exclude human characters and animals unless specifically requested. Preserve evidence of habitation and activity through furniture, equipment, food, illumination and environmental animation.

02. ARTISTIC BIOPUNK AESTHETIC
Maintain an elegant, sophisticated Artistic Biopunk aesthetic throughout the miniature.
Architecture and biological structures should appear naturally integrated through centuries of organic growth and skilled craftsmanship.
Use flowing architectural forms, botanical ornamentation, branching supports, living vascular marble, translucent biological membranes, organic structural ribs, filigree, sculpted floral capitals, exposed roots, cultivated organisms, bioluminescent algae, organic glass vessels and intricate biological installations wherever appropriate to the reference.
Preserve the regional architectural influence represented in the supplied image.
Favour warm ivory, cream, soft terracotta, muted rose, antique gold, aged brass, natural wood, moss green, turquoise, jade and restrained luminous biological colours where consistent with the reference.
Maintain a harmonious balance between biological growth and architectural sophistication.
Avoid grotesque mutations, body horror, industrial clutter, excessive machinery, mechanical gears, modern objects and futuristic electronic equipment unless explicitly present in the reference.
Preserve the beautiful, inviting, whimsical and believable quality of an artistic fantasy miniature.
Avoid simplified toy-like geometry, excessively saturated colours, cartoon rendering, excessive gloss and uniform plastic-looking surfaces.

03. CORE RENDERING ENGINE
Use Three.js with WebGLRenderer and WebGL 2.
Use hardware-accelerated GPU rendering.
Implement physically based rendering using the metallic-roughness workflow.
Use MeshStandardMaterial for conventional materials and MeshPhysicalMaterial for advanced materials where appropriate.
Extend materials through custom GLSL vertex and fragment shaders, ShaderMaterial and onBeforeCompile shader modifications.
Use linear colour-space calculations with correct sRGB input and output management.
Use HDR intermediate rendering, half-float render targets, depth textures, multisample anti-aliasing and multi-pass rendering.
Implement physically informed lighting, environment reflections, custom post-processing and AgX or carefully calibrated filmic tone mapping.
Use procedural geometry, offline geometry generation and precomputed lighting data whenever beneficial.
External production tools including Python, NumPy, SciPy, Trimesh, Blender, Embree-compatible ray tracing and equivalent geometry-processing libraries may be used during construction.
The final interactive environment must run independently inside a web browser.

04. ARCHITECTURAL GEOMETRY
Construct all major architectural elements as genuine three-dimensional geometry.
Use parametric modelling, custom indexed BufferGeometry, Bézier curves, Catmull-Rom splines, profile extrusion, swept geometry, lofted surfaces, lathe geometry, procedural branching, Boolean modelling, subdivision surfaces, adaptive curve segmentation and custom mesh generation as appropriate.
Construct curved walls, vaulted ceilings, pointed arches, architectural ribs, columns, capitals, cornices, mouldings, window frames, balustrades, railings and decorative structural elements with accurate profiles and proportions.
Create actual openwork geometry wherever gaps, silhouettes or negative spaces are visually important.
Use bevelled edges, rounded profiles, carefully calculated vertex normals and smooth shading to produce realistic edge highlights.
Use normal maps and baked surface relief extensively for fine engravings, shallow carvings, masonry imperfections, small cracks and decorative surface patterns.
Avoid unnecessary polygon expenditure on details that can be reproduced convincingly through textures.
Use modular construction and shared geometry for repeated architectural components.
Preserve handcrafted irregularity through restrained geometric and material variations.

05. STRUCTURAL ACCURACY
All architectural structures must be physically coherent and correctly interconnected.
Construct curved staircases using mathematically consistent circular or spline-based centre lines, shared radial cross-sections, constant usable width, evenly distributed risers, correctly oriented treads, continuous undersides and corresponding handrails.
Ensure staircases meet both floors precisely.
Create appropriate openings in balcony railings at staircase landings.
Prevent intersecting, inverted, stretched, overlapping or floating stair geometry.
Ensure furniture, vegetation, walls, doors, columns and equipment leave sufficient circulation space.
Check structural clearances mathematically wherever possible.
Inspect the model from front, rear, side, overhead, underside and close-up camera positions.
Correct visible geometry defects before delivery.

06. TEXTURE MAP SYSTEM
Consider the following twenty texture map categories during material planning.
01 Base Color Map.
02 Normal Map.
03 Roughness Map.
04 Metallic Map.
05 Ambient Occlusion Map.
06 Emissive Map.
07 Alpha Map.
08 Height or Displacement Map.
09 Detail Normal Map.
10 Specular Intensity Map.
11 Clearcoat Map.
12 Clearcoat Roughness Map.
13 Transmission Map.
14 Thickness Map.
15 Material Blend Mask.
16 Curvature or Cavity Map.
17 Lightmap.
18 Wetness Map.
19 Flow Map.
20 Caustics Map.
Generate and use only the maps necessary for each material.
Create high-quality seamless procedural textures and physically meaningful material variations.
Use multiscale surface detail, consistent texel density, UV mapping, triplanar projection, world-space texture coordinates, texture atlases, channel packing, shared texture libraries, mipmapping, anisotropic filtering and texture deduplication.
Use appropriate compressed texture formats where beneficial.
Keep colour textures and non-colour data textures correctly differentiated.
Avoid visible texture seams, obvious repetition and inconsistent texture scale.

07. ADVANCED MATERIALS AND SHADERS
Develop a scene-specific reusable material library.
Implement custom GLSL capabilities including Fresnel shading, procedural noise, fractal Brownian motion, Voronoi cellular patterns, domain warping, triplanar mapping, vertex colour blending, multilayer material blending, detail normal blending, depth-based shading, subsurface scattering approximations, translucent foliage shading, animated emissive shading and vertex displacement.
Living marble should exhibit fine branching mineral and biological veins, subtle colour variation, satin reflections, microscopic imperfections and restrained translucency.
Architectural stone should exhibit fine relief, cavity definition, softened edges and natural weathering.
Roof membranes should exhibit cellular patterns, subtle vascular structures, variable thickness and warm transmitted illumination.
Gold, bronze and brass should exhibit metallic reflections, roughness variation, fine engraving, oxidation and subtle patina.
Wood should exhibit directional grain, natural colour variation and appropriate surface coatings.
Ceramics, fabrics, glass, leather and food should possess individually appropriate surface characteristics.
Develop dedicated bark, moss, porous rock, biological membrane, algae culture and ornamental metal textures wherever relevant.
Avoid assigning uniform material properties to unrelated surfaces.

08. ORGANIC FOUNDATION AND GEOLOGICAL MODELLING
If the reference depicts a floating miniature world, construct a complete irregular floating geological foundation with a convincing three-dimensional underside.
Use signed distance fields, volumetric procedural modelling, smooth Boolean unions and subtraction, Marching Cubes surface extraction, multiscale noise, cavity generation, mesh smoothing and geometry optimisation where appropriate.
Create irregular rock masses, eroded surfaces, porous geological formations, natural cavities, soil layers and overhanging ledges.
Integrate major structural roots into the rock through volumetric blending.
Construct secondary roots using tapered spline geometry, branching algorithms, recursive subdivision, varying cross-sections, root junctions and fine hanging root filaments.
Roots should intertwine, split, reconnect, penetrate geological cavities and emerge naturally from the foundation.
Avoid uniformly distributed cable-like roots.
Use triplanar materials, displacement, normal maps, ambient occlusion, curvature-based weathering and moss blending.
Prevent geological geometry from penetrating architectural floors, pools and interior spaces.

09. VEGETATION AND MOSS
Create varied three-dimensional vegetation appropriate to the reference.
Use individual curved leaf meshes, foliage cluster cards, alpha-tested textures, double-sided materials, custom foliage normals, backlighting, translucency, procedural scattering and GPU instancing where suitable.
Introduce natural variations in scale, orientation, density, colour, age and species.
Construct continuous surface-conforming moss using irregular mesh surfaces, procedural displacement, multiscale moss textures, fine geometric strands, fuzz shading and irregular growth boundaries.
Use trailing moss, hanging vines, grasses, ferns, flowering plants, succulents and coral-like biological growths where appropriate.
Integrate vegetation naturally with architecture and geological surfaces.
Avoid obvious repeated spherical vegetation clusters.
Implement gentle vertex shader wind and subtle independent plant movement.

10. LIGHTING AND GLOBAL ILLUMINATION
Implement a hybrid lighting system combining precomputed ray-traced illumination with real-time lighting.
Use offline ray tracing or equivalent light baking to calculate surface occlusion, direct light visibility, diffuse sky visibility, local illumination, soft shadows, indirect light bounces and colour bleeding.
Use multiple indirect light bounces where computationally practical.
Store precomputed lighting through vertex attributes, dedicated lightmaps, irradiance data or equivalent GPU-accessible structures.
Use higher-resolution floor lightmaps to preserve contact shadows beneath furniture, plants and architectural elements.
Implement HDR environment lighting, hemisphere lighting, directional lighting, controlled local illumination and physically informed light attenuation.
Use warm candlelight, lantern illumination, oven fires, coloured biological lighting and reflected environmental light where appropriate.
Independently calculate contributions from important local light sources.
Preserve readable architectural detail inside shadowed areas.
Use baked ambient occlusion, screen-space ambient occlusion or GTAO, contact shadows and carefully controlled shadow softness.
Avoid flat ambient illumination, excessively black shadows, burned-out highlights and excessive real-time shadow-casting light counts.

11. GLASS, BIOLOGICAL MATERIALS AND REFLECTIONS
Use image-based lighting, prefiltered environment maps, PMREM, Fresnel reflections and roughness-dependent reflection behaviour.
Construct stained-glass windows using physical decorative tracery, coloured glass surfaces and simulated transmitted illumination.
Use MeshPhysicalMaterial transmission, refraction, index of refraction, thickness, attenuation, transparent layering and custom glass shaders where appropriate.
Construct luminous biological vessels with layered materials, animated cellular textures, internal emissive gradients, subtle pulsation and local coloured illumination.
Use selective bloom to produce controlled luminous highlights.
Create the impression of living biological systems integrated into architectural structures.

12. WATER RENDERING
Where water is present, implement a dedicated custom water rendering system.
Use animated multilayer normal maps, different ripple frequencies, flow-controlled movement, Fresnel reflections, dynamic planar reflection rendering, reflection distortion, depth-dependent colour, shallow-water transparency, refraction and light absorption where appropriate.
Use animated caustics, underwater illumination, illuminated pool edges, reflected coloured light, wetness masks and subtle waterline shading.
Use depth textures and additional render passes where beneficial.
Match water movement to the environment. Ornamental indoor pools should remain calm with gentle surface disturbances.
Preserve the water body's actual shape, boundaries and spatial relationship with surrounding structures.

13. FURNITURE AND ENVIRONMENTAL DETAIL
Reproduce visible furniture, equipment, tools, vessels, containers, ornaments and small objects through modular three-dimensional assets.
Include appropriate tableware, food, plants, textiles, lighting fixtures, biological installations and functional equipment.
Use shared geometry, instancing, material variations and carefully controlled procedural placement.
Maintain realistic scale, surface contact and spatial clearance.
Populate the environment with convincing evidence of activity while maintaining an uncluttered composition.
Do not omit secondary environmental details simply because they are small.

14. TIME-OF-DAY RENDERING SYSTEM
Implement five independently selectable lighting environments within the same interactive model.
01 Sunrise with peach, lavender and warm directional illumination.
02 Midday with reference-matched daylight and natural material colours.
03 Sunset with rich amber sunlight, orange horizons and warm reflected illumination.
04 Blue Hour with cool atmospheric illumination contrasting against warm interior lighting.
05 Midnight with a deep blue star-filled sky, moonlight, candlelight, biological illumination and luminous water where applicable.
Use independently calculated directional light visibility and shadow data for different solar and lunar directions.
Separate diffuse sky illumination, sunlight, moonlight and local artificial illumination into independently controllable contributions.
Use packed lighting attributes and lightmaps where beneficial.
Adjust material illumination, stained-glass transmission, environmental reflections, emissive intensity, water appearance and atmospheric colours consistently with each lighting environment.
Implement smooth shader-based interpolation between lighting states.
Provide an optional automatic sixty-second day cycle.
Preserve the reference lighting as the default environment or as the closest corresponding selectable preset.
Maintain the complete geometry and material identity of the miniature across all lighting environments.

15. ATMOSPHERE AND POST-PROCESSING
Create a soft atmospheric background appropriate to the reference using procedural gradients, layered noise, subtle cloud formations, atmospheric haze, floating luminous particles and nighttime stars where appropriate.
Use HDR filmic tone mapping, controlled bloom, colour grading, white balance, highlight compression, shadow refinement, subtle vignette, anti-aliasing and restrained sharpening.
Use very subtle depth of field only where it improves miniature perception.
Maintain strong clarity across the architectural miniature.
Avoid excessive bloom, lens flare, chromatic aberration, film grain and heavy blur.

16. ENVIRONMENTAL ANIMATION
Implement relevant continuous environmental animations including water ripples, reflections, caustics, candle flames, fire, flickering illumination, cooking steam, biological fluid movement, algae pulsation, floating particles, foliage movement, hanging vegetation and drifting atmospheric formations.
Keep movement subtle, natural and physically believable.
Provide independent environmental animation and automatic day-cycle controls.
Allow the turntable, environmental animation and day cycle to operate simultaneously.

17. CAMERA AND INTERACTIVE PRESENTATION
Match the reference camera using an orthographic camera or long focal-length perspective camera where appropriate.
For conventional isometric miniature references, begin with approximately 24 degrees of camera elevation and adjust through visual comparison.
Preserve the reference composition, apparent scale and aspect ratio.
Provide interactive orbital rotation, mouse-wheel zoom, panning, camera reset and touch-compatible navigation.
Include a compulsory automatic turntable completing one full rotation every fifteen seconds.
Orbit the camera around the stationary environment to preserve baked lighting consistency.
Provide predefined inspection cameras covering the principal view, architectural details, important interiors, rear elevation, foundation, vegetation and other visually significant features.
Keep the interface hidden by default with a small reveal button.
Include controls for lighting presets, day cycle, turntable, environmental animation, rendering quality, camera selection, component visibility, wireframe inspection, lighting inspection and background visibility.
Include a Statistics button displaying actual triangle and vertex counts, mesh batches, texture counts and rendering information.
Include a Textures button displaying the generated texture maps with individual download functionality.
Include high-resolution PNG screenshot export, preferably 4096 by 3072 pixels.
Include an optional decorative description plaque, disabled by default.

18. PERFORMANCE AND MEMORY OPTIMISATION
Prioritise near-AAA artistic visual quality while maintaining practical interactive browser performance.
Use indexed geometry, geometry batching, instancing, shared materials, adaptive tessellation, geometry simplification, normal-map baking, frustum culling, level of detail, compressed assets, efficient texture allocation, cached lighting, reduced-resolution reflection passes and reusable render targets where appropriate.
Use adaptive rendering quality with Standard, High and Ultra presets.
For a complex architectural miniature initially target approximately 1.5 to 2.5 million rendered triangles, adjusting according to visual requirements and measured performance.
Treat approximately 25 to 45 MB as a flexible standalone HTML size target for a complex scene.
Avoid sacrificing important silhouettes, architectural detail or material quality solely to meet arbitrary numerical budgets.

19. QUALITY ASSURANCE
Construct the scene through internally managed production stages.
Render and inspect intermediate results whenever supported.
Compare the actual rendered model against the supplied reference.
Evaluate architectural accuracy, lighting, material richness, visual density, colour harmony, organic integration and miniature appearance.
Inspect all staircases, railings, floors, furniture, foundations and intersections for defects.
Test shader compilation, WebGL compatibility, camera controls, lighting presets, animation, turntable timing, visibility controls and downloadable resources.
Correct identified problems before delivery.
Do not substitute the original reference image, image projections, camera-facing billboards or flat image warping for genuine three-dimensional modelling of the principal environment.

20. FINAL DELIVERY
Deliver the completed interactive miniature as a downloadable, self-contained HTML file containing Three.js, geometry, textures, lighting data, shaders and all required runtime resources.
The file must be capable of running locally on Ubuntu Linux through a compatible modern browser without requiring a separate development server, internet connection, installation process or programming knowledge.
Provide an actual rendered preview image of the completed 3D model.
Provide a concise summary of implemented technologies, actual geometry statistics, file size, controls and any remaining limitations.
Preserve the original reference image as the visual benchmark throughout production.
Make reasonable independent technical decisions where necessary.
Ask for clarification only when a significant artistic or structural decision cannot reasonably be inferred from the reference.
Do not publish the resulting model online unless explicitly authorised.
```

<a href="../README.md">English</a> · <a href="../README.es.md">Español</a> · <a href="../README.pt.md">Português</a> · <a href="../README.ja.md">日本語</a> · <a href="../README.ko.md">한국어</a> · <a href="../README.de.md">Deutsch</a> · <a href="../README.fr.md">Français</a> · <a href="../README.it.md">Italiano</a> · <a href="../README.tr.md">Türkçe</a> · <a href="../README.ru.md">Русский</a> · <a href="../README.zh-CN.md">简体中文</a> · <a href="../README.zh-TW.md">繁體中文</a>
