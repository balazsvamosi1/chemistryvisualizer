# Level 8 astrophysics — source-based physics and chemistry teaching audit
2026-11-29. Reviewed Beta 0.2156 (49 guided lessons, five astrophysics lessons), then renumbered in 0.2157. This is an AI source review from teacher perspectives, not independent teacher or student evaluation.

## Findings
Physics correctness 8/10; chemistry integration 3/10; prerequisites 6/10; teaching explanation 4/10; interaction 7/10; assessment 4/10; progression 4/10. Heuristic ratings only. Existing L0–7 cover matter/density, atoms/isotopes, chemical reactions, units/direct proportionality/graphs/powers of ten, F=ma, kinetic/potential energy, thermal motion, inverse-square Coulomb force, waves and photon energy, optical energy partition. These support introduction but not independent mastery of the advanced formulas.

## Prerequisite bridge
- L5: inverse and inverse-square proportionality, square/fourth powers and roots, scientific notation arithmetic.
- L6: vector direction, acceleration even at constant speed, circular motion and gravitational potential, power (W), flux (W/m²), Kelvin and gas pressure.
- L7: continuous vs line spectrum, thermal emission, absorption, distinction between photon energy and total power.
- L8 opening: AU, light-year (distance, not time), solar/planetary scale, mass versus weight. Recommend earlier lessons without hard locks.

## Lesson audit
- Gravity: correct point-mass acceleration formula. Explain mass vs force, free fall and why orbiting is not absence of gravity. Add vector visualization, worked calculations and transfer.
- Orbits: correct Kepler period, but diagram uses fixed size even when a changes; no motion, speed, perihelion/aphelion or variable eccentricity in guided activity. Add common-scale comparison, animation, Kepler laws and Solar System measurement.
- Stars: correct wavelength-form Planck/Wien and Stefan–Boltzmann laws. Normalized curves hide absolute brightness; visible strip hue is schematic and not a calibrated spectrum. Explain power vs surface flux, Kelvin, radius, wavelength and color; add fixed-scale comparison, plasma, fusion versus combustion, stellar elements and absorption/emission lines qualitatively. Avoid implying blackbody peak is perceived color.
- Climate: correct uniform-temperature airless equilibrium with Bond albedo, unit emissivity and factor four. Explain disk vs sphere area, reflection vs absorption, flux, infrared emission, greenhouse and why equilibrium is not necessarily surface temperature. Add gas composition and pressure.
- Relativity: correct weak-field advance; diagram exaggerated, not actual integrator. Teach orbit closure, angular units, evidence and Newtonian limits first; provide Mercury comparison and distinguish perturbations from GR.

## Missing instructional integration
Existing five lessons bypass standard depth selector, glossary, transfer assessment, prerequisite links and diagrams in teaching UI. Each has two measurements and one binary comprehension question; correct guessing can complete a lesson. Default slider values require moving away and back before capture. Add initial measurement availability, explicit target and fixed conditions, worked examples, misconception-specific feedback, numerical and independent transfer questions. Existing free labs for 3D Solar System, Lagrange and N-body lack corresponding guided lessons. Provide age-appropriate basic explanation and optional formalism.

## Suggested order
1 scale and units; 2 gravity; 3 circular motion and orbits; 4 Solar System; 5 Lagrange/N-body; 6 stellar radiation; 7 stellar chemistry/plasma/fusion; 8 spectra and elements; 9 planetary atmospheres and energy balance; 10 relativity as optional advanced bridge. Quantum levels 9–11 remain planned. No new scientific modules implemented by the renumbering release.

## Verification outstanding
Desktop/Android real-browser navigation, capture, localization, scale/plot checks, numerical regression execution, independent teacher and learner feedback. Do not claim completion or 9/10 quality before evidence.

## 0.2158 follow-up
Implemented ten guided lessons, prerequisite links, explanation tabs, examples and transfer questions; initial model capture and common-scale orbit drawing. New activities: light-travel time, approximate solar axes, L4/L5 stability threshold, approximate fusion energy and illustrative hydrogen/sodium absorption lines. Limitations: beginner and school explanations overlap; no dedicated numerical input, no full N-body guided integration, no atmospheric radiative transfer, no absolute spectrum comparison yet; browser and independent teacher verification pending.

## 0.2159 follow-up audit
Added ten numerical checks before transfer, distinct prediction/check prompts for new lessons, correct matching standalone modes, a fixed reference spectral comparison, and orbit scale adjustment to fit 4 AU. Remaining: independent learner/teacher testing, true animated guided orbit, integrated N-body measurements, physical atmosphere model, calibrated spectral colors and explicit glossary. Beginner and school text still shares material; do not claim full depth differentiation. Numeric input exercises are not mastery proof.

## 0.2160 stellar evolution audit
Added separate original-code stellar atlas with five illustrative initial masses and stage sequences, schematic cutaway, nuclear processes and cool-region molecule examples. The M dwarf's final remnant is explicitly theoretical; high-mass outcomes are examples, not deterministic thresholds; CNO is catalytic, fusion is nuclear and molecules are external/cool. Equal phase animation intervals are not physical durations. Current mass, radius, temperature and luminosity by phase are not computed; initial mass and representative main-sequence properties only. Browser and independent evaluation remain open.

## 0.2161 follow-up
Corrected lack of phase properties and HR diagram, reused the existing viewer geometry/projection/sphere functions via isolated mount, added animated Kepler orbit with instantaneous radius and speed, single-layer grey atmosphere surface-temperature model and correct atlas return navigation. No external code. Remaining: full N-body guided measurements, glossary, language localization of molecular context and more differentiated teaching. Phase anchors are illustrative and not validated against stellar evolution tracks. Browser execution remains unverified.

## 0.2162 prerequisite and interaction audit
Reviewed original 44 lessons: direct proportionality, powers of ten, F=ma, thermal motion, wave and photon relationships are available; inverse powers/roots, vector circular motion, power/flux and gas law/ionization were not adequately taught. Four bridge lessons added at Level 8 entry rather than modifying legacy IDs. Added N-body controlled comparison (existing Yoshida engine, identical initial Earth orbit, 365 days, outer mass 1/300 Earth masses), stellar lifecycle comparison, 16 glossary entries. Greenhouse graph now reflects emissivity; HR arrow corrected; missing molecule renderer explicit. New bridge activities use simple graph/bar models; no independent teacher or real browser test. Stellar phase values still illustrative; MIST/PARSEC not imported. More specific transfer questions and detailed chemistry reaction pathways remain open.
