# Stellar evolution atlas — scientific scope and provenance
Beta 0.2160. Original project JavaScript and Canvas artwork, no code or images copied from external repositories; existing project licensing applies. No new dependencies.
Representative single-star scenarios (0.2, 1, 2.5, 12 and 35 solar masses). Spectral classes are main-sequence examples; temperature/lifetime are approximate teaching values, not interpolation of evolutionary grids. Mass loss, rotation, metallicity and binary interaction change the outcome. The 35-solar-mass scenario illustrates one possible path; direct collapse without visible supernova is possible. The 0.2-solar-mass scenario's far-future endpoint has not been observed. Layer sizes, colours, displayed radii and phase timing are schematic. Products listed are qualitative; no abundance or chemical equilibrium model. Molecular examples indicate possible environments, not guaranteed compositions. Iron-group core is not a source of exothermic fusion. The CNO cycle produces helium, not carbon as its net product. No claim of research-grade stellar modeling.
References:
- NASA, Stellar types: https://science.nasa.gov/universe/stars/types/
- NASA, Star lifecycle: https://science.nasa.gov/mission/webb/star-lifecycle/
- NASA, Stars: https://science.nasa.gov/universe/stars/
- Chandra, Stellar evolution: https://chandra.si.edu/stellarev/
- Agúndez et al., Chemical equilibrium in AGB atmospheres (2020), https://doi.org/10.1051/0004-6361/202037496
- ATOMIUM molecular inventory, https://doi.org/10.1051/0004-6361/202347632
- NASA Chandra field guide: https://chandra.si.edu/xray_sources/stellar_evolution.html
Source-level checks only; desktop/mobile visual and learner tests pending.

## Beta 0.2161
Phase anchors are deliberately illustrative, not extracted from MIST/PARSEC. Luminosity is computed as (R/Rsun)^2 (T/5772 K)^4. Missing photospheric properties shown as unavailable. HR axis temperature decreases to the right; points link discrete teaching phases only. Molecules use the existing software renderer through an isolated mount, not a second renderer engine. Bond drawings are schematic, not measured geometry or quantum chemistry. The grey atmosphere is a single IR-emitting layer, not a climate forecast. No browser test performed.
