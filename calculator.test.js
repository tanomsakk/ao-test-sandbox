const assert = require("node:assert/strict");
const { add, subtract, multiply, divide } = require("./calculator");

// --- add ---
assert.strictEqual(add(2, 3), 5);
assert.strictEqual(add(-1, 1), 0);
assert.strictEqual(add(0, 0), 0);
assert.strictEqual(add(-5, -3), -8);
assert.strictEqual(add(0.1, 0.2), 0.1 + 0.2);

// --- subtract ---
assert.strictEqual(subtract(5, 3), 2);
assert.strictEqual(subtract(0, 0), 0);
assert.strictEqual(subtract(-1, -1), 0);
assert.strictEqual(subtract(3, 5), -2);

// --- multiply ---
assert.strictEqual(multiply(2, 3), 6);
assert.strictEqual(multiply(-2, 3), -6);
assert.strictEqual(multiply(0, 100), 0);
assert.strictEqual(multiply(-4, -5), 20);

// --- divide ---
assert.strictEqual(divide(10, 2), 5);
assert.strictEqual(divide(-6, 3), -2);
assert.strictEqual(divide(7, 2), 3.5);
assert.strictEqual(divide(0, 5), 0);

// --- divide by zero ---
assert.throws(() => divide(1, 0), {
  message: "Cannot divide by zero",
});

// --- input validation ---
assert.throws(() => add("a", 1), TypeError);
assert.throws(() => subtract(1, null), TypeError);
assert.throws(() => multiply(undefined, 1), TypeError);
assert.throws(() => divide(1, NaN), TypeError);
assert.throws(() => add(Infinity, 1), TypeError);

console.log("All tests passed.");
