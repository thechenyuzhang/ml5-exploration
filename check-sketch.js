// Exercise p5 callbacks without loading a model or opening a browser.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { runInNewContext } = require("node:vm");
const predictions = [];
const results = [];
let classify;
let clear;
const context = {
  ml5: { imageClassifier: () => ({ classify: (_, cb) => predictions.push(cb) }) },
  createCanvas: () => ({ mouseReleased: cb => { classify = cb; } }),
  createButton: () => ({ mousePressed: cb => { clear = cb; } }),
  createDiv: initial => {
    const box = { text: initial, html: value => { box.text = value; } };
    results.push(box);
    return box;
  },
  background() {},
  nf: value => value.toFixed(2)
};
runInNewContext(readFileSync(require.resolve("./public/sketch.js"), "utf8"), context);
context.preload();
context.setup();
classify();
classify();
const answer = [{ label: "apple", confidence: 0.8 }];
predictions[1](null, answer);
predictions[0](new Error("old request"));
assert.equal(results[0].text, "Label: apple");
assert.equal(results[1].text, "Confidence: 0.80");
classify();
clear();
predictions[2](null, answer);
assert.equal(results[0].text, "Label: ...");
classify();
predictions[3](null, []);
assert.equal(results[0].text, "Label: try another drawing");
console.log("Late, cleared and empty predictions handled.");
