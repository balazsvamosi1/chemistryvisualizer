# Chemistry Lab — consolidated roadmap
Updated 2026-11-28. Development target: a child with no prior knowledge can progress from everyday matter to introductory quantum mechanics and materials science. Existing labs remain accessible; guided learning is an additional layer. Priority P0 = blockers/foundations, P1 = important, P2 = later, P3 = research extensions. Completed work belongs in the README release history; proposed work is not complete until tested.

## P0 — Stability and guided learning
- [ ] Real Chromium/Android regression tests: all lab navigation, canvases, animation start/pause/reset, language changes, keyboard/touch, slider updates, switch between Hard and Sandbox, GitHub Pages deployment. Keep CI opt-in until explicitly approved.
- [ ] Audit animation speed, responsive layout, reduced motion, canvas accessibility and all current scientific links. Distinguish numerical tests from browser and student tests.
- [ ] Introduce a persistent, prerequisite-aware learning pathway (levels 0–10), separate from free exploration. No hard locks on advanced topics; recommend missing prerequisites.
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
| 8 Classical-to-quantum bridge | Photon, photoelectric effect, discrete energy levels, double slit, wave/particle duality | Add Light & Photon, Double Slit, Photoelectric, Energy Level labs |
| 9 Quantum mechanics | Probability, complex amplitude, wavefunction, Born rule, orbitals, quantum numbers, tunneling | Probability explorer, mathematical scaffolding, existing wavefunction and tunneling labs |
| 10 Quantum materials | Electronic bands, transport, defects, phonons, spin, quantum dots, optics, superconductivity, inverse fitting | Existing Quantum Materials Lab, guided prerequisites |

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
**Release gate:** pause Level 8 expansion until the P0 corrections and educational scaffold are implemented and browser smoke tests pass. Preserve every existing independent periodic table, molecule builder, game and laboratory. Improve the journey layer and shared lab adapters; no wholesale rewrite. Keep beta 0.2 versioning, main branch, and HU/DE/EN. Scores are heuristic source-review estimates, not learner testing (physical/UX: L0 7/5, L1 6/5, L2 7/5, L3 7/5, L4 6/4, L5 7/4, L6 8/6, L7 8/6).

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
- [ ] Reassess scientific accuracy, learning progression, visual clarity, all interactive controls, browser and student/teacher feedback. Prioritize demonstrated improvements over arbitrary 9/10 scores. Only then move to Level 8.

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
- [x] Return-to-lesson control, current stage retained, captured partial guided measurements restored in the same session; free experiments do not affect assessment. Planned levels 8–10 link to relevant previews, not completed lessons.
- [ ] Browser/mobile end-to-end checks of all routes and language changes; persistent partial draft storage across reload not implemented.

## Next implementation milestone
P0: CHEM-8A browser validation, CHEM-8B active bonding and CHEM-8E assessment, followed by CHEM-8C/D and CHEM-7; retain physics bridge backlog. Level 8 deferred.

## Constraints
Keep the static GitHub Pages experience and existing features; preserve Apache-2.0 compatibility and audit external dependencies. Maintain scientific model disclosures. No compulsory accounts, backend or time pressure for basic learning. All feature changes should have numerical and UI regression coverage as appropriate. Do not treat a successful commit as proof of deployment or browser operation.
