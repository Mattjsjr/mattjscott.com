// ============================================================
//  calm.js: calm mode, the one place that decides whether things
//  are allowed to move.
//
//  Order of priority:
//    1. What the visitor chose with the button (remembered).
//    2. Their device's "reduce motion" setting.
//
//  CSS reads it from <html data-calm="on">. From Stage 3, the
//  figures will read it through isCalm() and onCalmChange().
// ============================================================

const STORAGE_KEY = "calm-mode";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const listeners = new Set();
let calm = false;

// localStorage can throw (private windows, blocked cookies), and the
// page should still work if it does.
function readChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY); // "on", "off" or null
  } catch {
    return null;
  }
}

function saveChoice(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Not saved. The button still works for this visit.
  }
}

function apply(next, button) {
  calm = next;
  document.documentElement.dataset.calm = calm ? "on" : "off";
  button.setAttribute("aria-pressed", String(calm));
  for (const listener of listeners) listener(calm);
}

export const isCalm = () => calm;

export function onCalmChange(listener) {
  listeners.add(listener);
}

export function initCalmMode(button) {
  const choice = readChoice();
  apply(choice ? choice === "on" : reducedMotion.matches, button);

  button.addEventListener("click", () => {
    saveChoice(calm ? "off" : "on");
    apply(!calm, button);
  });

  // Follow the device setting if it changes, unless they've chosen.
  reducedMotion.addEventListener("change", (event) => {
    if (!readChoice()) apply(event.matches, button);
  });
}
