# A reproducible placement example

**Question.** Could a rectangular copy of a word clear a set of artificial circular blind areas with room for a positioning error? This is geometry, not an estimate of retinal sensitivity. The independent variable is the copy's location. Keep magnification equal when testing placement.

## Coordinate system

Angles are degrees in a flat local field. The reference direction is (0, 0), positive x points right and positive y up. The original crop is 4° wide and 1° tall. A zoom z makes the half-width 2z and half-height 0.5z. Candidate centres are (0, +6) and (0, −6). The combined error allowance e is 1° for illustration. Real trackers and maps need measured error bounds.

For a circular mask (x, y, radius r), the shortest distance from its centre to the copy at vertical offset v is

```text
dx = max(abs(x) - 2z, 0)
dy = max(abs(y - v) - 0.5z, 0)
spare = hypot(dx, dy) - r - e
```

The least spare distance over all masks must be strictly positive. Exact contact fails. Test zoom levels 3, 2 and 1 in that order. At a tie, try the upper position first. If neither position works at any zoom, leave the copy off. The offline demo also allows manual comparisons of rejected positions.

## Test fixtures

- A central radius of 3° permits 3× above with 0.5° to spare after the allowance.
- Add a second mask of radius 1° at (4°, 6°). Only the lower position fits at 3×.
- A central radius of 4° leaves zero spare at 2× and permits 1×. This only repositions the word.
- A central radius of 5° excludes both candidates even at 1×. A different display design would need its own evaluation.

## What could overturn this approach?

In a screen study subject to independent review, compare usual aids, ordinary zoom and repositioned zoom using equivalent new text, matched size and contrast, counterbalanced order and practice time. Keep the primary outcome as correct words per minute. Measure mistakes, missed peripheral targets, fatigue, discomfort and continued use separately. Avoid choosing a preferred position and scoring its performance on the same passages. A geometric fit alone cannot demonstrate any improvement. Abandon or revise the approach if the added movement fails to help or creates unacceptable distraction.
