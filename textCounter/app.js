(function () {
  "use strict";

  const inputEl = document.getElementById("tc-input");
  const encoder = new TextEncoder();

  function updateCounts() {
    const val = inputEl.value;
    const trimmed = val.trim();
    document.getElementById("tc-with-space").textContent = val.length;
    document.getElementById("tc-no-space").textContent = val.replace(/\s/g, "").length;
    document.getElementById("tc-words").textContent = trimmed ? trimmed.split(/\s+/).length : 0;
    document.getElementById("tc-bytes").textContent = encoder.encode(val).length;
  }

  inputEl.addEventListener("input", updateCounts);

  document.getElementById("tc-sample").addEventListener("click", () => {
    inputEl.value = "Mini Toolkit counts characters, words, and UTF-8 bytes in real time.\n한글은 1글자당 3바이트로 계산됩니다! 2026";
    updateCounts();
  });

  document.getElementById("tc-clear").addEventListener("click", () => {
    inputEl.value = "";
    updateCounts();
  });
})();
