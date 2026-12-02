/**
 * Helper: Updates any <output> element linked to an input via the `for` attribute
 */
function updateOutput(inputElement, suffix = "") {
  const output = document.querySelector(`output[for="${inputElement.id}"]`);
  if (output) {
    output.textContent = inputElement.value + suffix;
  }
}

/**
 * Reusable Function 1: Binds an input to a standard CSS property (left, top, color, backgroundColor, fontSize)
 */
function bindStyle(inputId, targetId, cssProperty, unit = "") {
  const input = document.getElementById(inputId);
  const target = document.getElementById(targetId);

  if (!input || !target) return;

  const applyStyle = () => {
    target.style[cssProperty] = input.value + unit;
    updateOutput(input, unit);
  };

  input.addEventListener("input", applyStyle);
  applyStyle(); // Run once on load to sync initial values
}

/**
 * Reusable Function 2: Binds an input to CSS transforms (scale or skewX) without overwriting other transforms
 */
function bindTransform(inputId, targetId, transformType, unit = "") {
  const input = document.getElementById(inputId);
  const target = document.getElementById(targetId);

  if (!input || !target) return;

  const applyTransform = () => {
    // Store current transform values in data attributes so scale and skew combine cleanly
    target.dataset[transformType] = input.value + unit;

    const scale = target.dataset.scale || 1;
    const skew = target.dataset.skew || "0deg";

    target.style.transform = `scale(${scale}) skewX(${skew})`;
    updateOutput(input, unit);
  };

  input.addEventListener("input", applyTransform);
  applyTransform();
}

/**
 * Reusable Function 3: Binds a text input to change an element's text content
 */
function bindText(inputId, targetId) {
  const input = document.getElementById(inputId);
  const target = document.getElementById(targetId);

  if (!input || !target) return;

  input.addEventListener("input", () => {
    target.textContent = input.value;
  });
}

// --- Initialize Controls Using Our Reusable Functions ---

// 1. Text Controls
bindText("word-input", "word");
bindStyle("word-color", "word", "color");
bindStyle("word-size", "word", "fontSize", "px");
bindStyle("word-x", "word", "left", "px");
bindStyle("word-y", "word", "top", "px");
bindTransform("word-skew", "word", "skew", "deg");

// 2. Shape (Face) Controls
bindStyle("face-color", "face", "backgroundColor");
bindTransform("face-scale", "face", "scale");
bindTransform("face-skew", "face", "skew", "deg");

// 3. Left Eye Controls
bindStyle("left-eye-x", "leftEye", "left", "px");
bindStyle("left-eye-y", "leftEye", "top", "px");

// 4. Right Eye Controls
bindStyle("right-eye-x", "rightEye", "left", "px");
bindStyle("right-eye-y", "rightEye", "top", "px");

// 5. Mouth Controls
bindStyle("mouth-x", "mouth", "left", "px");
bindStyle("mouth-y", "mouth", "top", "px");
bindTransform("mouth-scale", "mouth", "scale");