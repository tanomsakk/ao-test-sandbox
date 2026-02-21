function validate(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Arguments must be numbers");
  }
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new TypeError("Arguments must be finite numbers");
  }
}

function add(a, b) {
  validate(a, b);
  return a + b;
}

function subtract(a, b) {
  validate(a, b);
  return a - b;
}

function multiply(a, b) {
  validate(a, b);
  return a * b;
}

function divide(a, b) {
  validate(a, b);
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
