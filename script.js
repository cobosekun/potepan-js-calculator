$(function () {
  const calcDisplay = document.getElementById("calcDisplay");
  let expression = "";
  let shouldResetDisplay = false;

  function updateCalculatorDisplay(value) {
    calcDisplay.textContent = value || "0";
  }

  function sanitizeExpression(value) {
    return value.replace(/[^0-9+\-*/.]/g, "");
  }

  function appendCalculatorValue(value) {
    const operators = ["+", "-", "*", "/"];
    const lastChar = expression.slice(-1);

    if (shouldResetDisplay && !operators.includes(value)) {
      expression = "";
      shouldResetDisplay = false;
    }

    if (value === "." && expression.split(/[+\-*/]/).pop().includes(".")) {
      return;
    }

    if (operators.includes(value) && operators.includes(lastChar)) {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }

    updateCalculatorDisplay(expression);
  }

  function calculateResult() {
    if (!expression) return;

    const cleaned = sanitizeExpression(expression).replace(/[+\-*/.]$/, "");
    if (!cleaned) return;

    try {
      const result = Function('"use strict"; return (' + cleaned + ")")();
      expression = Number.isFinite(result) ? String(Math.round(result * 100000000) / 100000000) : "Error";
    } catch (error) {
      expression = "Error";
    }

    shouldResetDisplay = true;
    updateCalculatorDisplay(expression);
  }

  $(".calc-key").on("click", function () {
    const value = $(this).data("value");
    const action = $(this).data("action");

    if (value !== undefined) {
      appendCalculatorValue(String(value));
      return;
    }

    if (action === "clear") {
      expression = "";
      shouldResetDisplay = false;
      updateCalculatorDisplay(expression);
    }

    if (action === "delete") {
      expression = expression === "Error" ? "" : expression.slice(0, -1);
      updateCalculatorDisplay(expression);
    }

    if (action === "percent") {
      if (!expression || expression === "Error") return;
      expression = String(Number(expression) / 100);
      updateCalculatorDisplay(expression);
    }

    if (action === "equals") {
      calculateResult();
    }
  });

  document.addEventListener("keydown", function (event) {
    const allowedKeys = "0123456789+-*/.";

    if (allowedKeys.includes(event.key)) {
      appendCalculatorValue(event.key);
    }

    if (event.key === "Enter" || event.key === "=") {
      event.preventDefault();
      calculateResult();
    }

    if (event.key === "Backspace") {
      expression = expression === "Error" ? "" : expression.slice(0, -1);
      updateCalculatorDisplay(expression);
    }

    if (event.key === "Escape") {
      expression = "";
      updateCalculatorDisplay(expression);
    }
  });
});
