# DoodleNet · At what point does a circle become an apple?

**STEM for FEM · Drawing experiment** · [Workshop sequence](https://github.com/thechenyuzhang/stem4fem-live-demo) · [Reference solution](https://github.com/thechenyuzhang/stem4fem-answer)

Draw on the 300 × 300 canvas and stop twice. At each pause, write down what you expect the model to guess **before** looking at its label.

| Canvas | Change only this | Record |
| --- | --- | --- |
| A circle | Release the pointer. | First label and score |
| Same circle with a stem | Release again. | Which label changed, if any? |
| Cleared canvas | Wait for earlier requests. | The old label should stay gone. |

The last step is a subtle experimental control. If the first response can overwrite the second, the class may end up discussing a prediction for the wrong drawing. A score for one sketch also tells us very little about performance on other people's drawings.

## Follow the interaction

[React](src/App.js) renders the workshop title and logo. [The HTML shell](public/index.html) loads p5, ml5 and [the sketch](public/sketch.js) in sequence. The sketch initializes DoodleNet, draws a black line on a gray background and displays the highest-ranked result. An older callback arriving after a newer prediction or a clear operation is ignored.

<details>
<summary>Check the callback sequence offline or open the sketch</summary>

## Local checks

```sh
node check-sketch.js
```

This simulates two out-of-order responses, a cleared canvas and an empty result. It needs no packages or model weights.

To explore the UI with the original Create React App toolchain, use `yarn install --frozen-lockfile` and `yarn start`. The page fetches external scripts, a logo and model assets. The page pins ml5 to `0.12.2` for the historical callback API. Check that dependency first if the canvas appears without predictions. The offline check does not verify CDN compatibility.

</details>
