// Завдання 1: максимальне з двох чисел
function findMax(a, b) {
  return a > b ? a : b;
}

// Завдання 2: функціональний вираз subtract(a, b)
const subtract = function (a, b) {
  return a - b;
};

// Завдання 3: стрілкова функція sqrt(n)
const sqrt = (n) => Math.sqrt(n);

// Завдання 4: рекурсивна функція geometricProgression(n, a, r) — сума перших n членів геометричної прогресії
function geometricProgression(n, a, r) {
  if (n <= 0) return 0;
  if (n === 1) return a;
  return a * r ** (n - 1) + geometricProgression(n - 1, a, r);
}

// Завдання 5: замикання createDivider(divisor)
function createDivider(divisor) {
  return function (number) {
    return number / divisor;
  };
}

// Завдання 6: applyOperation(a, b, func)
function applyOperation(a, b, func) {
  return func(a, b);
}

// Завдання 7*: processSet(set, callback)
function processSet(set, callback) {
  for (const item of set) {
    callback(item);
  }
}

// --- Перевірка роботи у консолі ---
console.log("Варіант 2 — Завдання 1 (findMax 10, 25):", findMax(10, 25)); // 25
console.log("Варіант 2 — Завдання 2 (subtract 15 - 4):", subtract(15, 4)); // 11
console.log("Варіант 2 — Завдання 3 (sqrt 81):", sqrt(81)); // 9
console.log("Варіант 2 — Завдання 4 (geometricProgression n=3, a=2, r=3):", geometricProgression(3, 2, 3)); // 26

const divideBy2 = createDivider(2);
console.log("Варіант 2 — Завдання 5 (divider 10 / 2):", divideBy2(10)); // 5

const addNums = (x, y) => x + y;
const mulNums = (x, y) => x * y;
console.log("Варіант 2 — Завдання 6 (додавання 6 + 4):", applyOperation(6, 4, addNums)); // 10
console.log("Варіант 2 — Завдання 6 (множення 6 * 4):", applyOperation(6, 4, mulNums)); // 24

const mySet = new Set([2, 4, 6]);
console.log("Варіант 2 — Завдання 7* (Set + 1):");
processSet(mySet, (val) => console.log(val + 1));