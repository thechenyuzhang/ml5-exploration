// NOTE: STEP4
let classifier;
let canvas;
let label;
let confidence;
let defaultBackgroundColor = 150;

/**
 * Called directly before setup(),
 * the preload() function is used to handle asynchronous loading of external files in a blocking way.
 * If a preload function is defined,
 * setup() will wait until any load calls within have finished.
 */
function preload() {
  // Load the DoodleNet Image Classification model
  classifier = ml5.imageClassifier("DoodleNet");
}

// create the canvas
function setup() {
  // Create a canvas with 300 x 300 px
  canvas = createCanvas(300, 300);
  // Initialize the gray canvas
  // NOTE: For a grayscale images, the pixel value is a single number that represents the brightness of the pixel. The most common pixel format is the byte image, where this number is stored as an 8-bit integer giving a range of possible values from 0 to 255. Typically zero is taken to be black, and 255 is taken to be white.
  background(defaultBackgroundColor);

  canvas.mouseReleased(classifyCanvas);

  ///////////////////// NOTE: work on last
  // Create a clear canvas button
  let button = createButton("Clear Canvas");
  button.mousePressed(clearCanvas);
  // Create 'label' and 'confidence' div to hold results
  label = createDiv("Label: ...");
  confidence = createDiv("Confidence: ...");
}

/**
 * NOTE: Called directly after setup(),
 * the draw() function continuously executes the lines of code contained inside its block
 * until the program is stopped
 */
function draw() {
  // Set stroke weight to 15
  strokeWeight(15);
  // Set stroke color to black
  stroke(0);
  // If mouse is pressed, draw line between previous and current mouse positions
  if (mouseIsPressed) {
    line(pmouseX, pmouseY, mouseX, mouseY); // NOTE: mouseIsPressed pmousX etc. are system variables from P5.js
  }
}

// Only the most recent drawing may update the result.
let revision = 0;

function classifyCanvas() {
  const request = ++revision;
  classifier.classify(canvas, (error, results) => {
    if (request !== revision) return;
    const best = results && results[0];
    if (error || !best || !Number.isFinite(best.confidence) || !best.label) {
      label.html("Label: try another drawing");
      confidence.html("Confidence: ...");
      return;
    }
    label.html("Label: " + best.label);
    confidence.html("Confidence: " + nf(best.confidence, 0, 2));
  });
}

function clearCanvas() {
  ++revision;
  background(defaultBackgroundColor);
  label.html("Label: ...");
  confidence.html("Confidence: ...");
}
