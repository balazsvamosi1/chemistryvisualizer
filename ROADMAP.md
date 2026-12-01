# Chemistry Lab — consolidated roadmap
Updated 2026-11-28. Development target: a child with no prior knowledge can progress from everyday matter to introductory quantum mechanics and materials science. Existing labs remain accessible; guided learning is an additional layer. Priority P0 = blockers/foundations, P1 = important, P2 = later, P3 = research extensions. Completed work belongs in the README release history; proposed work is not complete until tested.

## CURRENT HANDOFF — read this first (2026-11-28)
**Repository:** balazsvamosi1/chemistryvisualizer · branch main · application Beta 0.2162 (3D Solar System; prior navigation baseline commit `97239b3eeaea8432e0ff76979acdc47f47ea716b`). Live URL: https://balazsvamosi1.github.io/chemistryvisualizer/
This section supersedes older status wording below; the older sections retain historical decisions and backlog. This handoff is documentation only, not a new application release.

### Owner's requirements
- Work directly on main, using the current head and atomic commits; never overwrite concurrent changes. Increment visible Beta 0.2xxx version, README and cache query strings for changed scripts on application releases.
- Preserve the periodic table (all views), molecule builders, material library, existing independent labs, Academy, Quest, mini-games, maze and quantum tools. Improve and integrate; do not rebuild the application or introduce mandatory accounts/backend.
- HU/DE/EN throughout. Beginner-first, accessible on Android/mobile, intuitive and visual; progress from no prior knowledge through classical physics to quantum mechanics/materials. Goal is at least 9/10 educational and scientific quality, not an invented rating.
- Update this roadmap after each batch. Mark only actually implemented features complete and distinguish source/numerical checks, browser tests, deployment, and independent learner/teacher evaluation. User expects execution, not just proposals.

### Actual coverage at 0.2153
| Area | Status |
|---|---|
| Levels 0–7 | 44 guided lessons, four-stage journey, 44 schematic SVGs, 44 glossary entries, 44 transfer questions; ten numerical questions; prerequisite links and depth selector. |
| Levels 9–11 | Planned only; preview links to existing labs. No guided lessons yet. |
| A1/A2/B1 | Initial correctness and interaction improvements implemented; further UI/assessment work open. |
| B2/B3/B4 | Diagrams and glossary present; target-specific measurements, capture button and observation tables present; matching/ordering, adaptive review, measurement conclusions and bridge lessons incomplete. |
| CHEM-1–6 | 19 optional chemistry workshop supplements in existing lessons. Mixtures, isotope and dipole exploration, equation balancing, reaction energy, neutralization and pH, separation accounting, valence/Lewis diagrams, intermolecular/metallic interactions, redox, kinetics, hydration, solubility and limiting reactants. Not 19 independently assessed lessons. |
| CHEM-8A | Five source corrections at 0.2152: metal neutrality, hydrogen-bond geometry, salt ion pairs, reaction-energy graph range, liter-specific measurements. |
| Navigation | 44 explicit routes and return-to-lesson implementation at 0.2153; same-session partial captured measurements preserved; 44 static route checks passed. Browser behavior not yet verified. |
| CHEM-8B | Active Lewis builder NOT committed. Previous implementation attempts failed reference validation. |
| CHEM-7/8C/8D/8E/9 | Pending, see detailed sections below. |

### Astrophysics branch (approved, independent from guided quantum Level 9 gate)
- [x] Project license switched to PolyForm Strict 1.0.0 with the same additional permissions as Sci-Fi Universe Manager, effective from Beta 0.2154; earlier grants remain valid. Third-party rights preserved. Source notices in LICENSES/astrophysics.md.
- [x] Advanced/Home Astrophysics Lab entry and initial four browser-only modes: gravity/potential, Lagrange points, Kepler orbits, N-body. Four upstream computational modules vendored without edits. No Python or backend needed by this lab. Numerical smoke checks, browser verification outstanding.
- [ ] ASTRO-1 QA: real desktop/Android browser navigation, animation start/pause/reset, localization, plot scaling, vector and unit checks. Validate multi-body scenarios against reference trajectories and port upstream regression cases to Node.
- [x] ASTRO-2 initial implementation (0.2155): eight JPL approximate planetary orbits, six moons (non-Earth idealized), generated belt and comet, camera/date/time controls, procedural shaders, MIT Three.js/OrbitControls. Fixed initial play-button access. No backend/private catalogue.
- [ ] ASTRO-2 QA: desktop/Android WebGL, navigation and camera/scale checks, accurate moon ephemerides and real small-body data. Browser verification pending.
- [x] ASTRO-3 initial numerical models (0.2156): Planck spectrum, Wien peak, luminosity; no real absorption lines or catalogue. Procedural star surface remains in Solar mode.
- [ ] ASTRO-3 remaining: stellar physics, temperature-color/luminosity and spectra, procedural surface shaders; actual blackbody/spectral calculations separated from illustrative rendering. Static star catalogue only after source licensing and attribution audit.
- [x] ASTRO-4 initial models (0.2156): weak-field precession and airless equilibrium, with comparison plots.
- [ ] ASTRO-4 remaining: relativistic precession comparative experiment, planetary atmosphere/energy-balance models implemented in JavaScript (not Python), classroom-quality evidence and assessment.
- [x] Guided Level 8 initial five lessons (gravity, orbits, stellar physics, energy balance, relativity), displayed before Level 9; existing IDs and progress preserved. Two measurements and comprehension question per lesson.
- [ ] Level 8 QA, transfer questions, diagrams and extended coverage; see ASTROPHYSICS_AUDIT.md. Existing L0–7 unchanged; former L8–10 renumbered L9–11.

### Level 8 teaching audit (2026-11-29)
- [x] 0.2162: six guided additions, 16 glossary entries, controlled N-body measurement, greenhouse graph and HR axis fixes. Bridges are at opening of Level 8, not independent Level 5/6 lessons. Browser QA and independent teacher assessment remain open.
- [x] 0.2161: HR phase anchors, computed luminosity, molecule viewer reuse, animated Kepler orbit, one-layer grey atmosphere and atlas return route. Remaining: full N-body guided measurements, glossary and depth, physical evolution tracks, browser and independent evaluation.
- [x] 0.2160 stellar evolution atlas: five representative scenarios, stage playback and cutaway, nuclear and molecular context, links from stellar lessons. Scientific references documented; browser/learner QA open. Future: physical evolution tracks, HR diagram, localized molecule details and mass/composition sensitivity.
- [x] 0.2159: ten numerical questions and distinct comprehension prompts, matching standalone routes, common-reference Planck spectrum option, orbit clipping correction. Browser and actual learner evaluation open.
- [x] 0.2158 initial ten-lesson expansion, prerequisite links, depth tabs, worked examples and transfer checks; default capture and orbit size fix. Remaining: genuine animated orbit, numeric exercises, full Lagrange/N-body and greenhouse experiments, independent validation.
- [ ] ASTRO-P0: bridge AU/light-year, inverse square and powers/roots, vector acceleration and circular motion, power/flux and Kelvin; add prerequisite links and three-depth teaching.
- [ ] ASTRO-P1: guided Solar System, Lagrange and N-body, plasma/fusion, stellar composition and spectral lines (qualitative before quantum), atmospheres and greenhouse, evidence-based relativity introduction.
- [ ] ASTRO-P2: transfer questions, numerical exercises, glossary, diagrams and misconception feedback; improve plot scale, spectrum legend, and capture default settings; browser and teacher/learner validation.
- Detailed source-based review: [ASTROPHYSICS_AUDIT.md](ASTROPHYSICS_AUDIT.md).

### Immediate next work (in order)
1. **NAV-QA / P0:** latest user reported mismatched laboratory links (moving particles went to density comparison). 0.2153 implements central route registry. Test all 44 actual clicks, concrete submode/preset, correct visual content and return, in browser desktop/mobile and all three languages. Particularly verify particles opens animated phase view (water/oxygen), ice water/ethanol, floating wood/iron, reaction water/carbon inside molecule tab, specific atom detail, H2O/O2 presets, stoichiometry solution mode, physics/wave selectors and local free-mode diffusion/scale/math. Test switching languages while a lab is open; the independent physics/wave render functions replace section children, so a return bar inserted inside those sections may be removed on re-render (risk identified from source, not browser-confirmed). Check return from stage 1 with one captured sample, stage 2, stage 3 including partially answered questions, and direct journey tab navigation. Current captured draft map is in memory only; persist safely across reload if desired. Do not claim preservation of unfinished quiz interaction or slider position without testing.
2. **B3/P0:** compare each tracker recipe to actual control min/max/step/defaults and callback payload, not only number of routes. Prove every target is reachable and recorded under consistent conditions; check animation timing and actual result quantities, stale pending sample invalidation, especially units, diffusion, density, phase and wave/physics. Preserve legacy progress. Add browser smoke tests (CI opt-in until approved).
3. **CHEM-8B:** finish active Lewis builder. Known precise reference-data bug in `journey-chemistry-bridge.js`: NH3 has 4 atoms but pairs=[1,0,0] (needs [1,0,0,0]); CH4 has 5 atoms but pairs=[0,0,0,0] (needs [0,0,0,0,0]). Previous two attempts aborted before commit because validation returned null. Fix BOTH, add array-length and shell/charge checks for all 7 references, then implement independently adjustable bond orders and lone pairs, electron budget, duet/octet/formal charge feedback. No existing builder removal. Follow with electronegativity comparison and qualitative density illustration.
4. **CHEM-8E/P0:** integrate the 19 existing workshop exercises into measured evidence, independent conclusion/transfer assessment and progress, rather than adding more passive demos. Include progressive hints, matching/ordering and adaptive review.
5. **CHEM-8C/8D:** actual separation apparatus (filter/funnel, condenser, cooling crystal growth linked to equilibrium solubility); weak/strong acids, dissociation, indicators, titration curves; reuse full acid-base lab. Verify solubility values with traceable sources and scientific units.
6. **CHEM-7:** absorption/emission spectra, discrete transitions, wavelength-dependent optical response, flame-lab connection. Do not conflate classical interference with single-photon detection.
7. Complete physics prerequisites (vectors, acceleration, work, period/oscillation, probability), C–G physical lab improvements and CHEM-9/H independent review. quantum Level 9 expansion remains gated on P0 and browser smoke tests.

### Source map for continuation
All JS paths below are under `assets/js/`. Read current files before editing.
- `chemistry-journey-model.js`: 44 lesson definitions and state restore (`chemistryJourneyV1`: current, stage, completed, predictions, attempts, observations). Do not break saved records. Route registry loads first.
- `journey-lab-routes.js`: explicit per-lesson destination, parameters and preview routes. Local routes stay in journey; update here instead of adding scattered tab exceptions.
- `chemistry-journey.js`: stage rendering, `activity(l,container,mark)`, `openRoute`, `renderLocal`, `returnToLesson`, `clearReturn`, in-memory drafts, record/capture, animation lifecycle. `chemistry-navigation.js` controls actual visible panels and tab groups. Reaction section is shown with molecule tab (hidden reactionTab must not be used as ordinary destination).
- `journey-experiment.js`: task-specific target values, fixed-variable context and observed flag; `valid/record/ready/comparison`. `chemistry-journey-foundation-ui.js`, `chemistry-journey-math-ui.js` and inline mini-labs supply observations.
- `journey-teaching-content.js`, `journey-b2-content.js`, `journey-teaching-ui.js`, `journey-diagrams.js`, `journey-glossary.js`, `journey-chemistry-representations.js`: localized theory, depth, diagrams, prerequisite/transfer and numerical checks, macro/micro/symbolic view.
- `journey-chemistry-models.js` + `journey-chemistry-workshop.js` (9 supplements); `journey-chemistry-bridge.js` + `journey-chemistry-bridge-ui.js` (5); `journey-reaction-models.js` + `journey-reaction-ui.js` (5). These are mounted in explanation stage via teaching UI. Pure model tests in tests/.
- `foundation-physics-engine.js` / `foundation-physics-ui.js`, `wave-light-engine.js` / `wave-light-ui.js`: standalone and embedded modes; public mount/select/ids. `density-lab.js` public configure; `phase-compare.js` public select(a,b,T); `app-core.js` legacy molecule presets and reactionSelect; `stoichiometry.js` stoichMode; `acid-base.js` existing full acid-base; `polaron.js`, `quantum-advanced-ui.js` quantum selector.
- `index.html`: deferred script order, cache versions and two visible Beta labels. `README.md`: release history. `tests/`: pure model regression tests. No successful end-to-end browser run has been established in this development sequence.

### Recent application commits
- 0.2153: `97239b3eeaea8432e0ff76979acdc47f47ea716b` route registry and lesson return.
- 0.2152: `5aeb06043537b99d68350e249b56271713a57233` audit corrections and roadmap.
- 0.2151: `d190f9c683c6f92c28c1da9c8da6a4f6716b64ba` five reaction/solution workshops, 364 direct numerical checks.
- 0.2150: `44c4d9f7592332e888f62e94cc7639190faac4f1` separation/valence/Lewis/interaction workshops.
- 0.2149: `aa1f0b6e07c6a6f9f66898499aefe4b250488803` nine chemistry workshops.
- 0.2148: `81770234d00c5ca4b14083ba41ceaafd6778d3e0` CHEM-1 fixes.
- 0.2147: `1b7eb63d8e38c213867e2be60bb8d46104238d76` all 44 schematic diagrams and chemical representations.
Latest chemistry source-review estimate was 8.25/10 (0.2151) versus 7.25/10 (0.2147); heuristic only, not independent teacher or learner results.

## P0 — Stability and guided learning
- [ ] Real Chromium/Android regression tests: all lab navigation, canvases, animation start/pause/reset, language changes, keyboard/touch, slider updates, switch between Hard and Sandbox, GitHub Pages deployment. Keep CI opt-in until explicitly approved.
- [ ] Audit animation speed, responsive layout, reduced motion, canvas accessibility and all current scientific links. Distinguish numerical tests from browser and student tests.
- [ ] Introduce a persistent, prerequisite-aware learning pathway (levels 0–11), separate from free exploration. No hard locks on advanced topics; recommend missing prerequisites.
- [ ] Beginner-first home: Start/Continue journey, Free Explore, Games, Glossary, My Progress. One primary action per screen; keep existing navigation accessible without competing controls.
- [ ] Reuse Academy guided flow and competency tracking; consolidate progress rather than create incompatible scoring. Store completion, attempts and misconceptions locally; do not equate completion or self-report with mastery.
- [ ] Micro-lessons: curiosity → predict → manipulate → observe → explain → practice → transfer; 5–10 minutes, progressive hints, simpler explanation and prerequisite links, no mandatory timers. Accept mistakes without penalties. Show formulas after intuitive exploration.
- [ ] Foundation labs: Matter & Particle Explorer, Scale Explorer (macroscopic to atomic/nuclear), Measurement & Mathematics (units, ratios, scientific notation, graph axes), Energy & Forces, Electricity & Charge, Waves & Interference.
- [ ] Three-language HU/DE/EN labels, theory, glossaries, feedback, and current slider values; accessible controls with explanations and physically valid bidirectional parameter links. Do not constrain independent experimental variables unnecessarily.
- [ ] Pedagogy/physics review at each stage; actual independent teacher and learner usability testing remains a separate goal.

## Learning pathway and prerequisites
| Level | Content | Existing resources / gaps |
|---|---|---|
| 0 Everyday discovery | Water, ice, air, metals, familiar materials, questions and observations | Material library, density; add guided discovery |
| 1 Invisible matter | Particle model, motion, mass, volume, density, phase changes, diffusion, scale | Density/phase lab; add particle/scale explorer |
| 2 Atoms | Charge, nucleus, protons/neutrons/electrons, elements, isotopes, periodic table | Periodic table; move quantum formalism to later levels |
| 3 Molecules | Formula notation, ionic/covalent bonds, ions, shape, crystal versus molecule | Molecule builder, material library |
| 4 Chemical change | Conservation, rearrangement, combustion, oxidation, dissolution, acids/bases | Reaction engine, Bunsen, acid-base; qualitative before logarithms |
| 5 Measurement and calculation | Ratios, units, graphs, scientific notation, mole, molar mass, concentration | Stoichiometry; add math/measurement bridge; teach elementary units already at level 1 |
| 6 Classical physics | Force, motion, energy, potential, heat, electric fields | Add foundational labs; link molecular dynamics |
| 7 Waves and light | Amplitude, frequency, wavelength, phase, wave speed, interference, standing waves, spectrum | Add wave explorer; connect flame spectra |
| 8 Astrophysics | Gravity, orbits, stellar radiation, planetary energy balance, relativity | Five guided lessons; pedagogical expansion pending |
| 9 Classical-to-quantum bridge | Photon, photoelectric effect, discrete energy levels, double slit, wave/particle duality | Add Light & Photon, Double Slit, Photoelectric, Energy Level labs |
| 10 Quantum mechanics | Probability, complex amplitude, wavefunction, Born rule, orbitals, quantum numbers, tunneling | Probability explorer, mathematical scaffolding, existing wavefunction and tunneling labs |
| 11 Quantum materials | Electronic bands, transport, defects, phonons, spin, quantum dots, optics, superconductivity, inverse fitting | Existing Quantum Materials Lab, guided prerequisites |

## P1 — Bridge lessons and integration
- [ ] Chemical Reaction Explorer: qualitative particle rearrangement before balancing, limiting reagents and equations.
- [ ] Probability Explorer: repeated trials, distributions, normalized probabilities before wavefunctions; teach complex amplitude conceptually before formalism.
- [ ] Light & Photon Lab, Double Slit Experiment, Photoelectric Effect, Energy Level Explorer; connect each to classical limitations and real-world examples.
- [ ] Separate beginner and advanced explanations; glossary links in every lesson and lab; misconception-specific feedback and transfer questions.
- [ ] Integrate mini-games and Quest with relevant prerequisites; keep fictional chemistry explicitly distinct from real experiments.
- [ ] Adaptive review and spaced retrieval, individual feedback rather than speed-based scoring; local progress export/reset.
- [ ] Validate all Academy tasks: one specific lab task per lesson, observable outcome, explicit self-report vs assessed result, separate prediction and assessment questions.
- [ ] Complete real reference crystal structures (including hematite), sourced material-specific transport parameters with uncertainty and provenance, defect relaxation and charge limitations.
- [ ] Molecular dynamics: force/energy consistency, deterministic regression, meaningful display speed, eventually 3D and calibrated materials; add optional thermostat and energy minimization with correct ensemble labels.
- [ ] Side-by-side simulation comparison with shared and independent controls; automated parameter sweeps, plots and CSV/JSON results.
- [ ] Improve quantum visualization with actual spatial axes, normalization, phase legend, isosurfaces as an optional addition; time-dependent solver boundary handling and convergence tests.

## P2 — Existing and new science backlog
- [ ] X-ray diffraction: structure factors, Bragg law, Miller indices, experimental/reference patterns.
- [ ] Phase transitions: thermodynamic interpretation, finite size, order parameters, distinction from schematic animations.
- [ ] Thermal transport and potential energy landscapes; lattice relaxation based on an explicit potential.
- [ ] Chemical equilibrium and kinetics, electrochemistry, organic chemistry; preserve previous README future-work items. Stoichiometry and acid-base already exist; deepen foundations and coverage rather than duplicate labs.
- [ ] Molecule builder: formal charge, aromaticity, stereochemistry, radicals, implicit hydrogen validation; clearly distinguish estimated and reference geometry. Evaluate optional engines only after dependency and license audit.
- [ ] Molecular Physics: graceful GitHub Pages offline/reference mode; backend-only features clearly marked before interaction.
- [ ] Real experimental reference comparisons, uncertainty and measurement errors; downloadable results.
- [ ] Full keyboard/accessibility and student testing across mobile/desktop.

## P3 — Research-oriented optional extensions
- [ ] Exciton dynamics and topological materials, only with validated educational models and prerequisites.
- [ ] More general inverse material design; explicit identifiability, data provenance and model limitations.
- [ ] Higher fidelity simulation only where justified; do not claim DFT, real material prediction, or research-grade results from simplified models.

## Progress 2026-11-28
- [x] Beginner journey MVP source implementation: 11-level map, home Start/Continue, seven interactive starter lessons (levels 0–1), local state and related-lab links. Code/data checks passed; real browser and learner validation pending. At this historical milestone only Levels 0–1 existed; current coverage is shown below.

- [x] Level 2 atom foundations (parts, charge, elements); Level 3 molecular foundations (formulas, bonding, ions, shape); Level 1 logarithmic scale explorer. Existing lab engines untouched; source/data checks only.

- [x] Level 4 chemical change and Level 5 measurement/math: eleven guided lessons with interactive illustrations; browser validation pending.

- [x] Level 6 physics foundations: eight guided lessons and an independent reusable lab for motion, net force, sliding friction, energy, springs, thermal motion, Coulomb force and potential. Numerical checks passed; browser validation pending.

- [x] Level 7 waves and light: ten guided lessons and reusable independent lab covering mechanical waves, coupled wave parameters, phase, standing waves, sound, refraction, electromagnetic spectrum/photon energy, additive/subtractive color, optical energy balance and classical double-slit diffraction. Numerical checks passed; browser validation pending.

## Teaching and UX recovery program — audit of levels 0–7 (2026-11-28)
**Release gate:** pause quantum Level 9 expansion until the P0 corrections and educational scaffold are implemented and browser smoke tests pass. Preserve every existing independent periodic table, molecule builder, game and laboratory. Improve the journey layer and shared lab adapters; no wholesale rewrite. Keep beta 0.2 versioning, main branch, and HU/DE/EN. Scores are heuristic source-review estimates, not learner testing (physical/UX: L0 7/5, L1 6/5, L2 7/5, L3 7/5, L4 6/4, L5 7/4, L6 8/6, L7 8/6).

### Batch A — correctness and functionality (P0)
- [ ] Make tasks require actual changed parameters and comparison evidence, not a single arbitrary click. Distinguish observed/self-reported tasks from verified measurements; randomize or balance assessment positions, avoid rewarding guessing.
- [ ] Repair animation lifecycle and navigation/deep links, visible controls, reload/resume and hidden-panel behavior. Test all 44 activities and independent labs in real desktop and mobile browsers, language changes, keyboard and touch, and verify deployment.
- [ ] Correct water bond geometry, representative isotope, liquid particle exchange, graph axes/ticks and units, optical zero-intensity rays, spectrum return controls, pH indicator depiction and mass/volume illustrations. Review numerical and visual consistency, not just equations.
- [ ] Audit all slider help, displayed values, dependencies, valid ranges and defaults; explain independent vs dependent variables. Make controls and animations accessible, no forced sound or motion.

- [x] Batch A initial source fixes: representative lithium isotope, water geometry, bounded schematic liquid motion, fixed non-time graph labels, spectrum return, zero optical channels, pH categories, graph ticks and assessment position variation. Browser verification and remaining assessment/task fixes pending.

- [x] Batch A2: two distinct settings of the same parameter required for guided experiment progression; comparison readouts, explicit animation cleanup, additional slider-specific explanations. Interaction evidence is not proof of understanding. Browser smoke tests and task-specific numerical criteria remain open.

### Batch B — educational framework (P0)
- [ ] Ten-step lesson content: everyday curiosity; visual explanation; plain-language terms; explicit guided task; measured comparison; detailed theory; formula with worked example; varied practice; transfer to a new context; reliable further reading.
- [ ] Three levels of explanation (beginner / school / advanced); progressive hints, glossary and prerequisite links, no hard locks; simple initial view with optional advanced controls. Start from observation, then formalism. Integrate existing Academy and Quest progress without deleting existing records.
- [ ] Visual explanatory panels (annotated diagrams, comparison cards, real-world examples), separate from the experimental canvas. One primary action, progress stepper, mobile responsiveness and reduced motion.
- [ ] Assessment beyond binary recognition: numerical, matching, ordering, prediction/observation and transfer; use alternative questions and meaningful feedback. Learner tests and independent teacher review required before any claim of mastery.

- [x] Batch B1: all 44 lessons have localized everyday examples, beginner concepts, specific experiment missions and advanced examples/model limits; selectable depth, four-step indicator and 10 numeric answer inputs. Source/data checks only. Actual annotated scientific diagrams, glossary, matching/ordering, task-specific measured results and browser/learner verification remain open for B2.

- [x] Combined B2/B3/B4 first implementation: 44 target-specific experiment recipes, fixed-variable checks for selected experiments, animation observation gating for seven experiments, saved observation tables, 44 transfer questions, prerequisite links, direct new-lab experiment selection and 15 initial schematic diagrams. Remaining: lesson-specific measurement validation beyond selected variables, complete scientific diagram set, dedicated glossary, matching/ordering, missing prerequisite lessons (work, vectors, acceleration, cycles, probability), adaptive review and actual browser/learner tests. Do not mark recovery complete.

### Batch C — Levels 0–1 (P1)
- [ ] Discovery table: draggable objects, water tank, balance and graduated cylinder; compare material properties (magnetism, conduction, elasticity). Reuse existing material/density data.
- [ ] Particle lab: continuous heating/cooling; particle interaction, liquid rearrangement, two-chamber diffusion, pressure/volume; macro/micro side by side. Reuse MD where physically valid, label simplified models.
- [ ] Continuous visual size zoom, adjacent objects at common scale, units and scale bar.

### Batch D — Levels 2–3 (P1)
- [ ] Drag/add/remove protons, neutrons and electrons, show Z/A/charge and isotopes; open correct element in existing periodic table. Explain electron cloud versus schematic shells.
- [ ] Guided tasks with existing molecule builder, formula and geometry checks, water vs CO₂; electronegativity, polarity, bond energy, hydrogen bonding and crystal/molecule distinction.

### Batch E — Levels 4–5 (P1)
- [ ] Animated atom-conserving reaction rearrangement, bonds breaking/forming, activation energy, exo/endothermic reactions, rates; equation balancing linked to existing reaction tools.
- [ ] Visual math: linked quantities, fixed-axis graphs with units, tables, worked examples, measurement error, ratio/unit conversion, molar amounts and dilution; logarithms before quantitative pH.

### Batch F — Level 6 (P1)
- [ ] Energy skate track, direct manipulation of objects and force vectors, tug-of-war/net force, spring and pendulum, two-dimensional charge field and potential map with movable probe. Keep current idealized analytic experiments available; distinguish calculated from schematic motion.

### Batch G — Level 7 (P1)
- [ ] 2D wave tank with movable sources, obstacles and slits; reflection, interference, diffraction and resonance.
- [ ] Prism/rainbow, lens/mirror rays, polarization, 3D E/B field illustration. Photon energy vs photon count/intensity, spectral mixing, colored object illumination, wavelength-dependent reflection/absorption/transmission/emission with reference data, full double-slit apparatus.
- [ ] Ensure every zero-energy channel is invisible and all passive energy balances close; no false colors for invisible light without explicit labeling.

### Batch H — re-audit and release gate
- [ ] Reassess scientific accuracy, learning progression, visual clarity, all interactive controls, browser and student/teacher feedback. Prioritize demonstrated improvements over arbitrary 9/10 scores. Only then move to quantum Level 9.

### Design references (inspiration, not copied assets or code)
- PhET: https://phet.colorado.edu/en/simulations/browse — direct manipulation, implicit scaffolding, progressive controls; atom, density, energy skate, wave interference, color vision.
- Molecular Workbench: https://mw.concord.org/nextgen/ — macro/micro views, molecular motion and structured activities.
- Scale of the Universe: https://universe.allscales.space/en/ — continuous visual zoom and scale comparisons.
- Falstad Ripple Tank: https://www.falstad.com/ripple/ — 2D wave-field visualization.
- The Physics Classroom: https://www.physicsclassroom.com/ — diagrams, guided measurement and concept checks.
- OpenStax: https://openstax.org/subjects/science and NASA: https://science.nasa.gov/ems/ — scientific background; verify links and source-specific licensing before reuse.

### B2/B3 follow-up (0.2146)
- [x] 44 localized glossary entries; explicit record-measurement action and fixed 0.5 s sample time for dynamic physics comparisons.
- [x] Full schematic diagram coverage completed in 0.2147.
- [ ] Missing prerequisite bridge lessons, independent browser verification and measured conclusions remain open.

### Quality target 9/10 — first implementation (0.2147)
- [x] 44 lesson-specific schematic SVG illustrations, 9 macro/micro/symbolic chemistry explanations, invalid measurement capture disabled and fixed-variable changes invalidate pending data. 
- [ ] Further quality gate: independent physics/chemistry review of figures, worked examples and student testing; add bridge lessons (vectors, acceleration, work, cycle, probability); quantitative observation conclusions, matching/ordering/adaptive review; all C–G lab redesigns and browser regressions. No verified 9/10 rating yet.

## Chemistry teacher recovery audit (Beta 0.2147 → 0.2148)
Source-review score estimate 7.25/10 (L0 7.5, L1 7, L2 7.5, L3 7, L4 6, L5 7.5, L6 8, L7 7.5). Not a learner or independent teacher rating.
### CHEM-1 — correctness (P0)
- [x] Animated atom-conserving reaction rearrangement with bonds fading and forming (schematic, not kinetics).
- [x] Distinct 1:1 ion ratio and lattice views.
- [x] Solvent water symbols in sugar dissolution; separate ionic hydration still pending.
- [x] Dilution particle bounds, pH marker alignment and labeled ticks, contextual reaction buttons, selectable length/mass/volume units.
- [ ] Real browser verification and precise measurement target/evidence consistency across all activities.
### CHEM-2 — matter and mixtures
- [ ] Pure substances, homogeneous/heterogeneous mixtures, filtration, distillation, crystallization; macro/micro/symbolic views.
### CHEM-3 — atomic structure and bonding
- [ ] Isotopes, valence electrons, Lewis structures, metallic bonding, electronegativity, molecular polarity, hydrogen bonds, dipole interactions and London dispersion. Reuse existing periodic table and molecule builder.
### CHEM-4 — reaction science
- [ ] Equation balancing, redox, energy profiles, activation energy, catalysis and rates; temperature/concentration effects; distinguish thermodynamics and kinetics.
### CHEM-5 — solutions and acid/base
- [ ] Sugar vs salt hydration, saturation and material-specific solubility; acid/base proton transfer, neutralization and dilution. Reuse existing acid-base lab.
### CHEM-6 — chemical calculation
- [ ] Logarithms before quantitative pH, molar mass, limiting reagents and stoichiometry, visual worked examples and meaningful assessments.
### CHEM-7 — chemistry and light
- [ ] Absorption/emission spectra, wavelength-dependent optical properties, connect existing flame test.
### CHEM-8 — quality gate
- [ ] Browser, mobile, independent teacher and student tests; no verified 9/10 before evidence.

### CHEM-2–6 starter workshops (0.2149)
- [x] Nine existing lessons receive interactive supplements: mixture categories; hydrogen isotopes; two equal bond dipole vectors; equation balancing; illustrative reaction enthalpy/catalyst; approximate sucrose/NaCl saturation; ideal strong-acid/base neutralization; pH logarithms. Numerical model spot checks passed. Supplements are not new standalone guided lessons.
- [ ] Finish separation simulations, valence/Lewis/metallic bonding and intermolecular forces with dedicated visuals, reaction rates, redox, ionic hydration and variable-temperature solubility, stoichiometry/limiting reagents, spectroscopy and all browser/learner validation.

### CHEM-2/3 follow-up (0.2150)
- [x] Five guided-lesson supplements: ideal filtration/distillation/crystallization component accounting; Lewis dots for eight main-group elements with Pauling electronegativity; seven Lewis molecule structures with electron-pair accounting; hydrogen bonding/dipole/London interaction diagrams; metallic vs ionic lattice.
- [x] Source checks: seven valence-electron balances and 33 separation configurations preserve both components. HU/DE/EN labels; optional expandable panels. 
- [ ] Real process apparatus, temperature-dependent separation and interactions, valence-shell/orbital fidelity, integration with full periodic table/molecule builder, browser and learner testing remain open. CHEM-4–7 follow-up remains open.

### CHEM-4/5/6 follow-up (0.2151)
- [x] Five optional interactive lesson supplements: first-order Arrhenius kinetics, Zn/Cu redox electron accounting, schematic ion hydration, approximate temperature-dependent NaCl/KNO3 equilibrium solubility, limiting-reagent stoichiometry.
- [x] 364 direct numerical conservation checks across parameter grids; model-specific limits documented. Solubility table is rounded illustrative textbook data; independent reference provenance still required.
- [ ] Real laboratory validation, broader reaction orders, detailed hydration dynamics, existing lab integration, adaptive assessment, spectroscopy (CHEM-7), and browser/learner testing remain open.

## Chemistry re-audit (0.2151)
Source-review estimate 8.25/10 versus 7.25/10 at 0.2147; not independent teacher/learner validation.
### CHEM-8A — scientific corrections (P0)
- [x] Neutral monovalent metal schematic, donor/acceptor water orientation, paired salt ions, energy-axis bounds, liter-specific measurement.
- [ ] Browser verification and source provenance for solubility values.
### CHEM-8B — active bonding
- [ ] Independent Lewis builder, electron budget, duet/octet, formal charges, electronegativity comparison and electron-density illustration. Integrate existing molecule builder where possible.
### CHEM-8C — separation apparatus
- [ ] Filter, funnel, condenser, distillation and cooling/crystallization linked to solubility.
### CHEM-8D — acid/base
- [ ] Strong/weak acids, dissociation, indicators and titration curves.
### CHEM-8E — workshop pedagogy (P0)
- [ ] Measurement capture, independent assessments and separate evidence for all 19 workshops.
### CHEM-7 — spectroscopy
- [ ] Absorption, emission, energy transitions, wavelength-dependent material properties and flame-lab links.
### CHEM-9 — final gate
- [ ] Browser/mobile tests, independent teacher and learner review; no verified 9/10 yet.

### Navigation recovery (0.2153)
- [x] Explicit route registry covering all 44 existing lessons; density/phase scenarios, atom and molecule presets, reaction selection, stoichiometry mode and physics/wave experiment selection. Topics without a matching standalone lab use their own free experiment instead of an unrelated tab.
- [x] Return-to-lesson control, current stage retained, captured partial guided measurements restored in the same session; free experiments do not affect assessment. Planned levels 9–11 link to relevant previews, not completed lessons.
- [ ] Browser/mobile end-to-end checks of all routes and language changes; persistent partial draft storage across reload not implemented.

## Next implementation milestone
P0: NAV-QA and B3 reachability/measurement validation first; then CHEM-8B and CHEM-8E, CHEM-8C/D, CHEM-7 and physics bridges. Follow CURRENT HANDOFF above; Quantum Level 9 deferred.

## Constraints
Keep the static GitHub Pages experience and existing features; preserve current PolyForm Strict project terms and existing third-party rights; audit external dependencies. Maintain scientific model disclosures. No compulsory accounts, backend or time pressure for basic learning. All feature changes should have numerical and UI regression coverage as appropriate. Do not treat a successful commit as proof of deployment or browser operation.

## Bunsen Lab — textbook heating follow-up (deferred)
- [x] Burner gas regulating screw, component highlighting and localized textbook flame zones (feature branch).
- [ ] Virtual heating of solids with crucible tongs; test-tube and beaker heating with appropriate equipment.
- [ ] Evaporating dish, salt solution concentration and crystallization; energy/temperature/time curves and heat losses.
- [ ] Supervised-lab safety concepts: fill level, tube direction, boiling delay, boiling chips, flammable liquids, hair and protective equipment; virtual error identification.
- [ ] Integrate heating exercises into guided learning and assessments after separate approval.

## Density — textbook review (pp. 212–218, 231 and chemistry pp. 38–39)
- [x] Virtual density measurement: regular solid, overflow displacement and liquid mass by tare; density calculation and unit conversion (feature branch).
- [x] Temperature-dependent schematic particle motion; approximate metal expansion at 0–100 °C, with boundary values outside this interval.
- [x] Diffusion and Brownian motion: reflecting random-walk models, removable partition, concentration readout and tracer path (feature branch).
- [ ] Internal energy vs temperature and evaporative cooling; heating/boiling curves with latent heat.
- [ ] Barometer and U-tube manometer in physics foundations.
- [x] Dry bulk density: adjustable porosity and solid density, brick/sponge-like examples.
- [ ] Beverage comparison (composition dependent), instrument resolution and measurement uncertainty.
- [ ] Guided Level 1 measurement integration and real-browser/mobile QA.

## Density — hydrostatics extension (pp. 229–230)
- [x] Buoyancy: fully submerged vs floating equilibrium, weight and buoyant-force arrows, displaced volume, material presets, numerical exercise.
- [x] Hydrostatic pressure: depth, liquid density, absolute vs gauge pressure, textbook rounding toggle, numerical exercise.
- [ ] Air pressure vs altitude, barometer and manometer in physics lab; specific heat and calorimetry in thermodynamics.
- [ ] Browser/mobile validation and guided curriculum integration.

## Density teacher audit follow-up
- [x] Independent measurement mode with hidden dimensions/volume inputs and tare calculation; four guided Level 1 lessons; diffusion history graph; corrected buoyancy formula label.
- [ ] Six interactive phase transitions, animated buoyancy, collision illustration, genuine side-by-side porous and thermal expansion comparison, separate transfer checks, reciprocal density exercises, full browser QA and independent teacher validation. 9.2/10 target remains unverified.

- [x] 0.2167: reciprocal density calculations, transfer checks, diffusion initial history and aspect ratio, readable mystery volumes, magnified thermal expansion with explicit scale.

- [x] Six phase-change animations with mass conservation and phase-fraction-derived volume/density (0.2168); gas animation reference error fixed.
- [ ] Browser QA and independent educational validation; other simulation enhancements remain deferred.

- [x] Klasse 7 worksheet alignment: cuboid, cylinder, radius/diameter, direct water displacement, density, error spotting, 60-point German mock test and notebook examples.
- [ ] Free-text explanation evaluation, browser/device QA, independent teacher review.

- [x] School audit 0.2170: formula recall, working fields, cylinder area, 1 mL zoom, open explanations and varied retests.
- [ ] Teacher/manual marking of open answers and workings; browser/mobile regression validation.

- [x] Density UI refactor: focused workspaces, school responsive layout, exam progress, scale inset positioning.
- [ ] Real-device viewport and route regression checks; adaptive exercise feedback and formula equivalence remain separate tasks.

- [x] Textbook p.216 visuals and integrated presets; original comparison renderer preserved.
- [ ] Real-device animation regression, physical collision visualization and additional refinement of supplemental hydro/measurement illustrations.
