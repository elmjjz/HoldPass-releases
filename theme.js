"use strict";

// Runs before the page is drawn: the visitor's own choice, or else the device's setting.
(() => {
  let saved = null;
  try { saved = localStorage.getItem("night"); } catch { /* storage is off */ }
  const night = saved === null ? matchMedia("(prefers-color-scheme: dark)").matches : saved === "1";
  document.documentElement.classList.toggle("night", night);
})();
