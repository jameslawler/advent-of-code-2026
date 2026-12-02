const fs = require("node:fs");

try {
  const data = fs.readFileSync("puzzle-02-input.txt", "utf8");

  // repeating pattern
  const pattern = ["r", "o", "y", "g", "b", "v"];

  // best order
  const bestOrder = ["r", "v", "b", "g", "y", "o"];

  // count each letter in the input
  const dataCounts = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };

  for (const d of data) {
    dataCounts[d]++;
  }

  let result = "";

  for (const bestLetter of bestOrder) {
    const letterCount = dataCounts[bestLetter];

    result = result + `${bestLetter.repeat(letterCount)}`;
  }

  console.log(result);

  let i = 0;
  const patternLength = pattern.length;

  // walk the distance
  for (const d of result) {
    do {
      i++;
    } while (pattern[i % patternLength] !== d);
  }

  console.log(i);
} catch (err) {
  console.error(err);
}
