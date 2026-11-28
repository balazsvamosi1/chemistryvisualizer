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
- [x] Beginner journey MVP source implementation: 11-level map, home Start/Continue, seven interactive starter lessons (levels 0–1), local state and related-lab links. Code/data checks passed; real browser and learner validation pending. Levels 2–10 remain planned, not completed.

- [x] Level 2 atom foundations (parts, charge, elements); Level 3 molecular foundations (formulas, bonding, ions, shape); Level 1 logarithmic scale explorer. Existing lab engines untouched; source/data checks only.

- [x] Level 4 chemical change and Level 5 measurement/math: eleven guided lessons with interactive illustrations; browser validation pending.

- [x] Level 6 physics foundations: eight guided lessons and an independent reusable lab for motion, net force, sliding friction, energy, springs, thermal motion, Coulomb force and potential. Numerical checks passed; browser validation pending.

- [x] Level 7 waves and light: ten guided lessons and reusable independent lab covering mechanical waves, coupled wave parameters, phase, standing waves, sound, refraction, electromagnetic spectrum/photon energy, additive/subtractive color, optical energy balance and classical double-slit diffraction. Numerical checks passed; browser validation pending.

## Next implementation milestone
P0: validate levels 0–7 in Chromium/mobile; then Level 8 classical-to-quantum bridge: photoelectric effect, discrete energy levels, probability and single-photon interference. Extend wavelength-dependent material reflection/absorption and spectral mixing with reference data; preserve existing labs.

## Constraints
Keep the static GitHub Pages experience and existing features; preserve Apache-2.0 compatibility and audit external dependencies. Maintain scientific model disclosures. No compulsory accounts, backend or time pressure for basic learning. All feature changes should have numerical and UI regression coverage as appropriate. Do not treat a successful commit as proof of deployment or browser operation.
