const display = document.getElementById("display");
let expression = "";

function updateDisplay() {
  display.value = expression || "0";
}

function calculate() {
  if (!expression) return;
  // Only allow calculator characters before evaluating the expression.
  if (!/^[0-9+*/.()\- ]+$/.test(expression)) {
    expression = "";
    display.value = "Error";
    return;
  }
  try {
    const result = Function('"use strict"; return (' + expression + ')')();
    if (!Number.isFinite(result)) throw new Error("Invalid result");
    expression = String(Number(result.toFixed(10)));
    updateDisplay();
  } catch {
    expression = "";
    display.value = "Error";
  }
}

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const { action, value } = button.dataset;
  if (action === "clear") {
    expression = "";
    updateDisplay();
  } else if (action === "delete") {
    expression = expression.slice(0, -1);
    updateDisplay();
  } else if (action === "calculate") {
    calculate();
  } else if (value) {
    if (display.value === "Error") expression = "";
    expression += value;
    updateDisplay();
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9.+*/()-]$/.test(event.key)) {
    expression += event.key;
    updateDisplay();
  } else if (event.key === "Backspace") {
    expression = expression.slice(0, -1);
    updateDisplay();
  } else if (event.key === "Enter" || event.key === "=") {
    calculate();
  } else if (event.key === "Escape") {
    expression = "";
    updateDisplay();
  }
});
