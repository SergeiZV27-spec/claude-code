# Meridian Colony Ship: handoff

This file is for the next Claude working on this project on the user's own computer. It covers:
- what the user asked for
- what is done
- what the references show
- how `meridian.html` is organised
- the plan for the remodel, which has not been started

Read all of it before you change anything.

## Get the project

```bash
git clone https://github.com/SergeiZV27-spec/claude-code.git
cd claude-code
git checkout claude/stoic-wozniak-52uj16
```

Everything for this project is in these paths:

| Path | What it is |
|---|---|
| `meridian.html` | The whole app: one self-contained file, with three.js r147 inlined. Open it in Chrome; it needs no server. Fonts come from Google Fonts. |
| `meridian-refs/` | Reference images from the films and from Jacopist's Discord. They are described in [Reference images](#reference-images). |
| `meridian-tools/check.js` | Playwright checks, described in [Testing](#testing). |
| `MERIDIAN_HANDOFF.md` | This file. |

The rest of the repo is an unrelated Claude Code fork. Its `CLAUDE.md` covers GitHub Actions only and doesn't apply here.

> **Note:** this GitHub repo is **public**. The images in `meridian-refs/` are Jacopist's renders and the user's screenshots of his films, kept here only as modelling references. Don't add more of his material to the repo without asking the user.

The live version is a claude.ai artifact:
- link: https://claude.ai/artifact/VDa7xS6TPgRwn57dotHdZs
- slug: `e48137f6-24a8-4c34-9330-d2d9a74a7df2`
- shared with: the owner only
- last published version: `1796345440-1f50`, the lore update, not the remodel

To republish, read the artifact's current version first and pass it as the base version. If you have no artifact tools, the user can upload the file themselves.

## What the user asked for

These are all of the user's requests, combined. The user writes casually; the intent is clear.

1. **Bring the project into this repo.** This is done.
2. **Make it match Jacopist's lore.** Use every video on https://www.youtube.com/@Jacopist/videos and his Discord (https://discord.gg/dVvXCszN6), and make the page accurate to the Meridian lore. This is done for the text; see [Lore facts](#lore-facts-already-in-the-page).
3. **Remodel the entire ship so it matches "What If YOU Were Born on a Generation Ship" 100%.** In the user's words: "the ship isn't really correct looking". The old model was built on a 2018 MacBook. The user has an **RTX 4070** and said to use all of it: "use the POWER of my PC", "use up the entirety of my GPU, idc how much workload, make it amazing". This is **not started.**
4. **Make it look like a realistic, high-quality model.** Use proper materials, glossy where things should be glossy rather than everything matte. Render at high resolution.
5. **Add realistic detail while keeping Jacopist's design.** It must not be bland, and it must be good.
6. **Redo missions 1–10** for the new model once the model is done.
7. **Add new missions inside the habitat during the cruise.** Claude designs them; a proposed set is in [Habitat missions](#habitat-missions-cruise-sub-steps).
8. **Show the timeline of the whole series.** These are the six videos the user listed, in order:

   | # | Video ID | Title |
   |---|---|---|
   | 1 | MVIwvywuQpQ | A Hyper Realistic Alien Invasion |
   | 2 | gr7qOFI6630 | Humanity's Last Stand |
   | 3 | 2pSbPFXNvGU | Desperate Counterattack |
   | 4 | tBNNABWdkIk | Two Alien Armies |
   | 5 | pUZw6AYBNcE | What if WE Were The Aliens? (the Meridian's voyage, 2612–2795) |
   | 6 | o_Hf1kVo23c | What If YOU Were Born on a Generation Ship |

   - Videos 1–4 are Jacopist's "First Contact" series: an alien ship heads for Mars, Mozambique survivors five years later, the Keths arrive, then Keths against the Spores and the first human warship.
   - Videos 5–6 are the Meridian films.
   - The films don't say the two series share a universe, so the page mustn't claim it.
   - The titles and summaries were reconstructed in the cloud session from thumbnails and third-party summary pages. Check them against the real videos before you put them in the page.

## Status

| Work | State | Commit |
|---|---|---|
| File brought into the repo | Done | `900b4a9` |
| Lore and text accuracy pass | Done and published | `8f457d8` |
| Reference images | Added | `d7a1794` |
| Remodel, missions 1–10, habitat missions, timeline panel, realistic rendering | **Not started** | — |

The cloud session had read the whole file and planned the remodel; the plan is below.

The current page still has the **old, wrong ship**:
- a 3.3 km spine with a forward dust shield
- 28 tanks on the outside
- small radiator wings
- a separate shadow shield
- a parkland interior

All of it gets replaced.

## Reference images

The images are in `meridian-refs/`. **Open them; they are the spec.**

| File | Shows |
|---|---|
| `discord-1-propulsion-mode.jpg` | The whole ship in **propulsion mode**: <ul><li>A red radiator **box** at the aft end, built from four panels folded back into a square tube.</li><li>A white-hot glow where the long **gold lattice truss** meets the box.</li><li>The small windowed drum at the far bow end.</li></ul> |
| `discord-2-panels-drum-disc.jpg` | **Rotation mode**, close up: <ul><li>Red gridded panels, each with a central spar and a polished **ball joint** in the middle, mounted on arms.</li><li>The lattice truss.</li><li>The big dark **disc**.</li><li>The **habitat drum**: off-white panels, dense rows of small lit windows, a few large white rectangles, dark ribs and a bright rim lip at the front edge.</li></ul> |
| `discord-3-white-hot-engine-end.jpg` | The drum and disc rim on one side, and the engine end blazing white on the other. Struts converge on the drive glow, and the panels' forward ends glow white-hot. |
| `discord-4-rotation-mode.jpg` | **Rotation mode overview.** <ul><li>Four red panels spread in a **pinwheel** around the engine hub, in a plane square to the ship's axis, each on an arm with a ball joint.</li><li>The hub has **four spheres** around the axis and a thin aft mast.</li><li>The truss runs forward to the drum and disc.</li></ul> |
| `discord-5-film-thumbnails.png` | Discord embeds of both films' thumbnails. <ul><li>"WE'RE COMING": the pinwheel radiators, truss and drum, with a Solar System → Alpha Centauri path.</li><li>"YOUR ENTIRE WORLD": the windowed drum in front of a **large white disc with dark radial wedges** and a hub.</li></ul> |
| `film-deck-cutaway.png` | The habitat's curved, stacked decks from the second film. From the hull inward: <ol><li>Homes: white walled houses with courtyards and round trees, on **red floors** with white paths.</li><li>Halls: tables and benches on tan floors.</li><li>Farms: multi-tier crop racks.</li><li>Storage: crate racks, with workshop areas.</li></ol> |
| `film-cruise-2773.png` | The ship in cruise, captioned "22 years before arrival / Played in 2773 for a passenger born aboard Meridian in 2738". |
| `film-alien-tower.png` | An alien tower in fog, captioned "We know two people died just from the blasts." |

The cloud session also used frames it could not save to the repo. They showed:
- the captain's message "for everyone who worked on Meridian" over the propulsion-mode ship
- a "HELP" / "CLASSROOM" paper-cutout scene
- "84 years before arrival / Played in 2711 for a passenger who was seven at departure", with an "18" badge and a "Vote" sign
- a "Neris" globe beside a "Landing evidence" board
- Moon date cards for 20 JAN 2622 and 13 JUL 2669

## Design spec

These measurements come from the references. One scene unit is 10 m. The ship's axis is Z, with the bow at +Z and the drives at −Z.

### Proportions

| Part | Size |
|---|---|
| Habitat drum | Diameter 45 (450 m), radius `R_HAB = 22.5`. Length about equal to the diameter. Keep it, since it fits 20,000 people. |
| Bow flange | About 1.15 × the drum diameter (radius about 26), with an axial docking fixture in front |
| Disc | About 2.2 × the drum diameter (radius about 50). It sits between the drum's aft end and the truss and **does not spin**. |
| Truss | Square lattice. Width ≈ drum diameter ÷ 1.5 ≈ 30 (300 m). Length ≈ 28–30 truss widths ≈ 850–900. Colour gold. |
| Radiator panels | Four, each about 200 × 260, which is 7–9 truss widths |
| Whole ship | About 12 km (1,200 units) |

### Layout, bow to stern

| z (approx.) | Part |
|---|---|
| +55 → +27 | Despun docking fixture |
| +25 | Bow flange |
| +22.5 → −22.5 | Spinning drum |
| −22.5 → −30 | Spin bearing and axle |
| −30 | Disc, about 2 thick, non-spinning |
| −31 → about −880 | Truss |
| −880 → −900 | Engine hub: four spherical drive chambers around the axis, magnetic nozzle cages and an aft mast |
| Aft of the hub | Radiators: a box in propulsion mode, a pinwheel in rotation mode |

### The two modes

Both modes come from Jacopist's renders and are central to the remodel.

**Propulsion mode** (burns, 1 g from thrust):
- The habitat is not spinning.
- The panels fold **aft** into a square box: four faces about 200 wide, each running about 260 aft from the hub.
- The drives at the hub fire aft, so the exhaust passes through the open middle of the box.
- The panels glow **white-hot** at their forward ends.
- Struts converge on the drive glow.

**Rotation mode** (cruise):
- The drives are off.
- The panels swing out on their arms into a pinwheel square to the axis and glow **deep red**.
- The drum spins at 2 rpm. At r = 219 m, ω = √(9.81/219) = 0.21 rad/s, or 2.0 rpm.

**Changeover order:**
- Into a burn: spin down → fold the panels into a box → light the drives.
- Out of a burn: drives off → unfold into the pinwheel → spin up.

Run it as a small state machine on three values: `spin`, `fold` (0 = pinwheel, 1 = box) and `thrust`. While it runs, the HUD shows "Changeover".

To animate the fold, slerp each panel's orientation between its two poses. Pivot it about a joint at radius about 100 from the axis, and have the arm follow the joint. A pitch of about 20° per panel about its long spar makes the cross read as a pinwheel.

### Realistic additions

These are gold "additions" that the Additions toggle can hide. Keep Jacopist's look first.
- Despun bow docking hub with docked shuttles, a communications dish, navigation and running lights, and attitude-thruster quads at the bow and the hub
- Spin bearing between the drum and the disc
- Propellant tanks **inside** the truss near the hub
- A maintenance crawler riding the truss
- Gold-foil coolant and power runs along the truss
- Radiator coolant manifolds along each panel's spar
- Gimbals on the drives
- A dust-clearing laser at the bow
- Landers docked at the bow hub

### Habitat interior

Four concentric decks just inside the hull, as in `film-deck-cutaway.png`. The radii are a proposal:

| Deck | Floor radius | Ceiling radius | Contents |
|---|---|---|---|
| Hull | — | — | Outer skin 22.5–22.3, shielding to 22.0 |
| 1. Residential | 21.9 | 20.9 (10 m tall, so the inside camera has room) | White walled homes with courtyards and trees, red floor with white paths |
| 2. Halls | 20.8 | 20.1 | Long tables and benches, partitions, kitchens, a classroom, an assembly hall with a big screen |
| 3. Farms | 20.0 | 19.3 | Multi-tier green crop racks |
| 4. Storage and workshops | 19.2 | 18.6 | Crate racks, workshop rooms with machines |

- **Core:** from 18.5 inward. Spokes, an axle and elevator shafts.
- **Floor area:** 4 decks × 2π × 220 m × 450 m ≈ 2.5 km², about 125 m² per person.
- **Instancing:** build all contents as `InstancedMesh` placed on the curved floor, with local up pointing toward the axis. That's thousands of houses, racks and tables, plus a few thousand people figures with colour variation.
- **Visibility:** show the interior group only when the cutaway is on or the camera is inside the drum. It is costly.

**Cutaway:** replace the old modelled wedge with **clipping planes**.
- Set `renderer.localClippingEnabled = true` and give the drum and interior materials two world-space planes with `clipIntersection: true`.
- Keep the planes set at all times, so the shaders don't recompile, and park them out of the way when the cutaway is off.
- Each frame, aim the wedge (about 120°) at the camera's azimuth. Transform the planes by `ship.matrixWorld`, because the ship moves during turnover.
- The drum can keep spinning through the fixed cut.
- Add two section caps at the wedge edges: textured planes in the ship frame that show the deck layers.
- three.js r147 depth materials copy `clippingPlanes`, so sunlight enters the cut.

**Interior lighting:**
- Emissive ceiling light strips.
- A low self-illumination on interior materials.
- The hemisphere light raised while the camera is inside.
- A few point lights near the camera.

### Rendering quality

The user explicitly wants all of this; the 4070 can afford it.

**Materials:**
- White drum panels: `MeshPhysicalMaterial` with clearcoat, glossy but not mirror-like.
- Gold truss: metalness 1, roughness about 0.25.
- Polished chrome ball joints and spars.
- Radiator panels: glossy emissive red, white-hot under thrust.
- Windows: reflective glass with warm emissive light.
- Off-white disc with dark wedges.

**Environment map:** raise the PMREM source from 256×128 to 1024×512, with the starfield and galaxy.

**Renderer:**
- Pixel ratio up to 2. A supersampled render target is an option on strong GPUs.
- MSAA 8 on WebGL2, up from 4.
- Shadow map 8192 where the GPU allows it, falling back to 4096. Fit the shadow camera to the current camera target and distance instead of a fixed ±185 box, since the ship is now about 1,200 long.
- More geometry segments.
- Retune the bloom for the white-hot glow.
- Optionally, a quality switch (Ultra/High), set from the GPU it detects.

**Camera:**
- `maxDistance` up to about 4,000.
- Overview shots from about 1,500–2,000 away.
- Keep the near-plane adaptation.

## Missions

The ten stages keep the same ids and order:

| # | id | Years | What happens with the new model |
|---|---|---|---|
| 1 | `yard` | 2677–2689 | Lunar orbit construction. The drum is half-skinned, the last truss bays are missing and the radiator panels aren't fitted yet. A gantry ring prints truss bays; a builder ship and drones weld. One of the four engines failed its pressure test and passed after repairs. |
| 2 | `tow` | 2689–2692 | Four lunar tugs haul the ship to Jupiter on lines to the disc rim (radius 50, clear of the drum). Scale the tugs up to about 40 units. |
| 3 | `fuel` | 2692–2699 | Jupiter depot: tankers, a refinery, storage spheres, and transfer arms to the tanks inside the truss near the hub. |
| 4 | `board` | 2699–2700 | Settlers ride shuttles from Earth to Jupiter, with no return trip. A terminal and walkway reach the bow docking hub. |
| 5 | `burn` | 2700 | Changeover to propulsion mode, then 16 days at 1 g. People stand on acceleration decks while Jupiter falls behind. Afterwards the ship changes over to rotation mode. |
| 6 | `cruise` | 2700–2795 | Rotation mode at 14,000 km/s (4.7% c). The coastal probe overtakes. **The habitat missions below are sub-steps here.** |
| 7 | `turn` | 2795 | Spin down, then attitude thrusters flip the ship end for end about its centre of mass. Use about z = −570, since the old code used −60. |
| 8 | `arrive` | 2795 | Fold into propulsion mode and brake toward Alpha Centauri B. |
| 9 | `orbit` | 2795 | Back to rotation mode over Neris. Landers depart. |
| 10 | `land` | "Part 2?" | Keep the existing imagined landing on Neris: forest clearing, alien towers on the ridge, fog. |

### Habitat missions (cruise sub-steps)

These are Claude's design. Show them as a sub-row of buttons when Cruise is active, and include them in the Play-mission film after the cruise exterior shots.

| # | Mission | Content |
|---|---|---|
| 1 | Four decks | Cutaway: "Where you are standing". |
| 2 | Born aboard, 2738 | The residential deck: homes, courtyards and trees. 57 years before arrival. |
| 3 | Classroom | What you're taught: Earth, the 24-hour day and 7-day week, why the voyage. The film shows a "CLASSROOM" door and a "HELP" sign. |
| 4 | Farms | The crop-rack deck. |
| 5 | Storage & workshops | The storage deck. |
| 6 | The vote, 2711 | 84 years before arrival, a passenger who was seven at departure turns 18 and votes for the first time. Show an assembly hall. |
| 7 | News from Neris, 2773 | 22 years before arrival. Probe pictures on a big hall screen show less forest than predicted and then a civilization that never answers. Add the "Landing evidence" board. |

Each mission needs a camera pose, a card with a title, year and text, and some motion, such as people walking.

## Lore facts already in the page

These were checked in the cloud session; keep them.

- **Before departure:**
  - Neris was found in 2612, around Alpha Centauri B, and it is already inhabited.
  - Earth then held about 21 billion people.
  - Laser-sail camera probes scouted ahead.
- **The ship and voyage:**
  - 20,000 settlers and crew.
  - Built in lunar orbit over about 12 years, then towed to Jupiter and fuelled with hydrogen and helium.
  - 4 main drives, and a 16-day departure burn at 1 g.
  - Cruise from 2700 to 2795 at 14,000 km/s.
- **Life aboard:**
  - A 7-day week and a 24-hour day.
  - Motto: "Feliciter homines · Pro humanitate · Pro terra".
- **Spelling:** the planet is spelled **Neris**. Some internal ids still say `nerys`; that's fine.
- **The landing** scene is imagined. Jacopist has announced a "What if WE Were Aliens Part 2".

## How `meridian.html` is organised

The file is about 4,734 lines. Line numbers are approximate.

| Lines | Section | Action |
|---|---|---|
| 1–271 | HTML, CSS, HUD markup (stage buttons, camera buttons, toggles, specs panel, habitat card, credit) | Update the text; add the habitat sub-row and a Series panel |
| 272–2420 | three.js r147, OrbitControls, EffectComposer, UnrealBloomPass, GammaCorrection, all inlined | Keep |
| 2422–2453 | App setup: renderer (`PR`, ACES tone mapping, PCFSoft shadows), scene, camera | Raise the quality settings |
| 2454–2526 | Helpers: `rng`, `cv`, `tex`, `variant`, `normalFromHeight`, `makeNoise`, `sfbm` | Keep |
| 2527–2740 | Ship textures: `makeHull(o)`, `makeRadiator(hot)`, `makeTank`, `radialTiles`, `makeFoil`, `makeSolar`, `makeHazard`, `makeNameDecal`, `glowCanvas`, `eyeTexture`, `makeStarTex` | Reuse; add a drum-window texture and a louvred radiator texture |
| 2741–2815 | Habitat textures for the old parkland | Replace with deck-floor textures |
| 2816–3050 | Planet textures for Jupiter, the Moon, Earth and Neris | Keep |
| 3051–3172 | Lighting, environment map, sky, sun, stars. Includes `SHIP_CENTER = V(0,0,-60)` and the shadow camera at ±185. | Retune for the 1,200-unit ship |
| 3173–3225 | Materials: `hullMat`, `M = {...}` | Upgrade to physical and glossy materials |
| 3226–3286 | Geometry helpers: `ship`, `extras`, `add`, `tipOf`, `strut`, `polar`, `truss`, `instanced`, `mtx`, `ring`, `beam`, `buildStruts`, `spot`, `navSpots` | Keep |
| 3287–3607 | **Old ship** | Replace |
| 3608–3727 | **Old realism additions** | Replace |
| 3728–3949 | Small craft, yard, terminal, depot, tugs, turnover puffs, coastal probe | Rescale and rework |
| 3950–4044 | Landing on Neris | Keep |
| 4045–4128 | Backdrop planets (`BD`, `BD_DEF`, `ensureBD`) | Keep |
| 4129–4137 | Post-processing (MSAA 4) | Raise to 8 |
| 4138–4179 | `PHASES`: the ten stages with sun, star, camera and text | Rewrite the cameras and text |
| 4180–4217 | Controls and `PRESETS` (camera buttons) | Rewrite |
| 4218–4284 | `TAGS`: labels anchored to ship points | Rewrite |
| 4285–4324 | Hover tooltips (`PICK_ROOTS`, `userData.tip`) | Update the roots |
| 4325–4408 | `placeStars`, `setBuilt`, `applyPhase`, `goPhase` | Rework |
| 4409–4475 | Film: `SHOTS` per stage and `filmStep` | Rewrite the shots |
| 4476–4536 | Mini map | Minor changes |
| 4537–4734 | `frame()` loop and resize | Rework |

The `frame()` loop handles:
- thrust and spin
- the flip
- cutaway and interior
- the day/night cycle
- plumes
- radiator glow
- each stage's activity
- tweens and film
- the near plane
- the HUD

### Names that later code depends on

The landing and backdrop code you keep uses names that the replaced sections define. Either keep defining these names or rewrite the code that uses them.

- **Defined in the landing section, which you keep:** `LAND_GROUND`, `L_P0`, `L_C`, `L_P1`, `L_P2`, `L_VEL`, `L_DOWN`, `L_QE`, `L_QI`, `surface`, `landerL`, `landLegs`, `landPlumes`, `landDust`, `landPlumeMat`, `merSky`, `towerTag`, `landFog`, `entryGlow`, `entryLight`
- **The landing section's dependencies:** `plumeMat.fragmentShader` and `PLUME_VS` (both defined in the old drive code), `M.heatShield`, `M.landerBody`, `M.glass`, `M.steel`, `M.dark`

Move `PLUME_VS` and the plume shaders somewhere you keep.

**Used by the stage, tag, film and loop code you're rewriting:**
`BUILD_TARGET`, `BUILD_REL`, `DX`, `TZ`, `SE`, `SH`, `HR_Z`, `RAD_Z`, `R_HAB`, `PHI_CUT`, `builder`, `builderGlows`, `crawler`, `cutGroup`, `depot`, `driveLight`, `drives`, `drones`, `drum`, `elevCars`, `eyeMat`, `fuelArms`, `fullHull`, `glowMat`, `groundMat`, `habFrame`, `hullBMesh`, `intLights`, `interior`, `lateTanks`, `navs`, `plasmaMat`, `plumeMat`, `probe`, `rcsPuffs`, `runLights`, `shieldPanels`, `shuttles`, `sunTubeMat`, `tankers`, `termRing`, `terminal`, `trams`, `trolleys`, `tugLead`, `tugPlumeMat`, `tugs`, `walkLights`, `weldLights`, `wheel`, `yard`

**Suggested approach:** write the new ship and stage code in chunks and splice them into the file with a script that checks each replacement, so nothing is replaced silently. Then run the checks.

## Testing

You need Node and Playwright:

```bash
npm install playwright
```

```bash
npx playwright install chromium
```

Then run the checks:

```bash
node meridian-tools/check.js smoke
```

```bash
node meridian-tools/check.js stages
```

```bash
node meridian-tools/check.js film
```

- `smoke` loads the page, lists any errors and saves a screenshot.
- `stages` clicks through every stage and saves screenshots.
- `film` plays the whole mission film and prints the stage order.
- Add `--gpu` to any of them to use a visible browser on the real graphics card. Without it they use the slow software renderer.
- Screenshots go to `meridian-tools/out/`, which git ignores.

For looking at the result, open `meridian.html` in Chrome directly; that's the real 4070 experience.

### Last results, before the remodel

- **Stages:** all ten stages work.
- **Film:** the full film plays in order with no errors: Lunar yard > Tow to Jupiter > Jupiter depot > Boarding > Departure burn > Cruise > Turnover > Arrival burn > Orbit of Neris > Landing.
- **`check.js smoke` in the cloud:** passed, with no errors.

## Limits found in the cloud session

These may not apply on the user's machine:
- YouTube watch pages redirected the cloud session to a captcha, so it worked from thumbnails, frames and third-party summaries. Locally the user can simply watch the videos, and screenshots from them are the best references.
- Claude can't read Discord. Ask the user for screenshots of anything unclear: the bow docking fixture, the hub's four spheres up close, the panel joints, and the inside of the drum.
- jacopist.com pages sat behind a "verifying your connection" check.

## Next steps, in order

1. Build the new ship to [Design spec](#design-spec), with physical materials, and check it from several angles at `--gpu` quality.
2. Add the four-deck interior and the clipping-plane cutaway.
3. Add the spin, fold and thrust state machine and the panel fold animation.
4. Rework stages 1–10: scenes, cameras, labels, tooltips and film shots.
5. Add the seven habitat missions as a cruise sub-row and put them in the film.
6. Add the series timeline panel and update the specs, the habitat card and the credit line for the new design.
7. Run `smoke`, `stages` and `film`, fix any errors, commit, and ask the user before republishing the artifact.
