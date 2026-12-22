# The Curious Form: scene plan

A test hero, built on its own page (`/lab/curious-form`) so it can be compared with the current home hero before either replaces the other.

## What exists today

- Astro 7 site; GSAP 3.15 is already installed (ScrollTrigger included).
- No Blender on this machine, so the package is modelled in code with three.js. Every part is a named object, so a Blender GLB with the same names can replace it later without touching the timeline.
- React Three Fiber is left out on purpose: one canvas, no React state in the loop, and one less dependency. Plain three.js is enough.

## Scene hierarchy

```
CuriousForm (Group)          the whole package, turns as one in stages 1, 2, 6
├── PetalShell (Group)       the folded paperboard exterior
│   ├── Petal_01 … Petal_05  five asymmetric petal panels, uncoated paperboard, each hinged at its base
│   └── BaseCup              the folded base the petals rise from
├── SealBand                 coral printed band around the base, with a small embossed mark
├── InnerTray                moulded cobalt tray, smooth satin
└── Confection               the glossy sculpted sweet, rose glaze
```

Lights: one large soft key (an area-style light from the upper left), a soft fill, a thin rim from behind, plus a soft studio environment for reflections. A shadow-catcher floor under the object.

## Cameras

| Stage | Camera | Object |
|---|---|---|
| 01 Introduction | front, slightly above, wide | closed, turning slowly into place |
| 02 Exploration | arcs round to a three-quarter view from the right, then low | closed; annotations: paperboard, fold, seal |
| 03 Exploded view | pulls back and up | petals hinge open and lift outward, tray rises, sweet rises out of the tray |
| 04 Macro | pushes in close on the sweet | background warms to coral; glaze highlights |
| 05 Transformation | orbits back out | parts reassemble; petals and band cycle through colourways |
| 06 Final | front, centred | closed; Urja's name and intro, link to selected work |

## Scroll timeline

One pinned section, about 6 screens long, with one GSAP timeline scrubbed by ScrollTrigger. Each stage is a labelled block of the timeline, so stages can be tuned one at a time. Type enters and leaves inside the same timeline.

## Phones and reduced motion

- Phones: shorter pin, fewer camera moves (front, three-quarter, exploded, final), no pointer tilt.
- Reduced motion: no pin and no scrub; the final composition shows as a still with the text beside it.
- No WebGL: a still image of the final composition (to be rendered once the look is approved).

## Build order

1. Static composition: the closed package, lit, on the ivory ground, with the oversized type. **(this step)**
2. Stage 01 and 02: entrance, camera arc, annotations.
3. Stage 03: exploded view.
4. Stage 04: macro and coral background.
5. Stage 05: reassembly and colourways.
6. Stage 06: final composition and hand-off to selected work.
7. Phone sequence, reduced motion, fallback still, performance pass.
