# STEM for FEM · Drawing with DoodleNet

What does a classifier see after the first stroke of a drawing? This workshop sketch asks DoodleNet for a prediction each time the mouse is released over the canvas. A learner can watch the guess change as the sketch takes shape.

## A two-stroke experiment

Draw a large circle on the 300 × 300 canvas, release the mouse and write down the top label and confidence. Add a stem. Compare the new guess with the first, then clear the canvas and try a different starting shape. The classifier may disagree with the intended object. A single confidence value says little about performance across drawings.

## Follow the interaction

[React](src/App.js) renders the workshop title and logo. [The HTML shell](public/index.html) loads p5, ml5 and [the sketch](public/sketch.js) in sequence. The sketch initializes DoodleNet, draws a black line on a gray background and displays the highest-ranked result. An older callback arriving after a newer prediction or a clear operation is ignored.

## Local checks

```sh
node check-sketch.js
```

This simulates two out-of-order responses, a cleared canvas and an empty result. It needs no packages or model weights.

To explore the UI with the original Create React App toolchain, use `yarn install --frozen-lockfile` and `yarn start`. The page fetches external scripts, a logo and model assets. The page pins ml5 to `0.12.2` for the historical callback API. Check that dependency first if the canvas appears without predictions. The offline check does not verify CDN compatibility.
