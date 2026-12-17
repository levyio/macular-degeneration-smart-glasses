<!-- SPDX-License-Identifier: CERN-OHL-S-2.0 -->

# A see-through reading window

This design source uses the [CERN Open Hardware Licence v2, strongly reciprocal](../LICENSES/CERN-OHL-S-2.0.txt). It is provided without warranty. Retain the licence and change notices when sharing sources. This is a first-order design for a model eye. Its specifications are hypotheses for a bench evaluation.

## Optical path

A frame camera captures a selected area of a sign. A button holds a still crop and releases it on demand. A visible-light microdisplay above an eyepiece provides the enlarged copy. A partly reflective plate redirects that light towards the model pupil and transmits the outside view. The camera image supplies the letters directly. The design does not guess missing letters or change an implanted device.

A clinician's field map could inform placement in a later study. The reader's preferred fixation direction and ability to distinguish crowded letters would require separate checks. In this concept, the module axis is first aligned to the selected area. The software's small correction range is relative to that axis. Moving from +6° to −6° requires re-aiming the module or redesigning the optical field. The demo compares candidate positions, without simulating a mechanical switch.

## Assumptions and dimensions

- Model an ideal eyepiece with effective focal length 25 mm and a microdisplay at its focal plane. This gives a distant virtual image in the thin lens approximation.
- Start with a 4° × 1° source and 3× angular magnification about the centre. The copy spans 12° × 3°. For either axis, the required physical span is 2f tan(θ/2), using the full angle θ.
- The copy occupies about 5.26 × 1.31 mm or 526 × 131 display pixels at 10 micrometre pitch. These are display samples, independent of retinal resolution.
- A 16° × 7° display field needs about 7.03 × 3.06 mm of active area. It leaves ±2° per axis for small movements when nominally centred.
- For a 4 mm pupil, up to 2 mm radial decentring and 40 mm folded path, a simple circular aperture estimate is 2 × (2 + 2 + 40 × hypot(tan 8°, tan 3.5°)) mm. This gives 20.26 mm. A candidate 22 mm opening requires ray tracing and bench checks, including clipping at the tilted plate.

## Failure modes to explore

A transparent display adds light. It cannot make a bright background dark. Record contrast loss, reflections, changes with pupil position, latency, accidental duplication and discomfort from mismatched focus. Keep the overlay off if the image is stale, tracking is unreliable, gaze jumps or the uncertainty budget is exceeded. A user must always be able to remove the overlay immediately.

No eyewear has been built. These estimates omit detailed surface prescriptions, material and coating selection, exposure evaluation and optical safety verification. No human exposure, navigation or clinical use is supported. First evaluate the idea with a model eye and a screen simulation.

[General background on optical combiners, Figure 3](https://www.oejournal.org/oej-data/oes/2023/8/PDF/oes-2023-0025.pdf#page=6)
