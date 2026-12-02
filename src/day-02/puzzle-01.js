const fs = require("node:fs");

try {
  const data = fs.readFileSync("puzzle-01-input.txt", "utf8");

  // repeating pattern
  const pattern = ["r", "o", "y", "g", "b", "v"];

  let i = 0;
  const patternLength = pattern.length;

  // walk the distance
  for (const d of data) {
    do {
      i++;
    } while (pattern[i % patternLength] !== d);
  }

  console.log(i);
} catch (err) {
  console.error(err);
}
