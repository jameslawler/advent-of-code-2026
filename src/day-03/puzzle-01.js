const fs = require("node:fs");

try {
  const data = fs.readFileSync("puzzle-01-input.txt", "utf8");
  let result = 0;

  // load data into matrix array
  const treesArray = [[]];
  let rows = 0;

  for (const d of data) {
    if (d === "\n") {
      rows++;
      treesArray.push([]);
    } else if (d === "#") {
      treesArray[rows].push(true);
    } else {
      treesArray[rows].push(false);
    }
  }

  // brute force to look for squares
  for (let i = 0; i < treesArray.length; i++) {
    for (let j = 0; j < treesArray[i].length; j++) {
      const isTree = treesArray[i][j];

      if (isTree) {
        for (let k = j + 1; k < treesArray[i].length; k++) {
          const isAlsoTree = treesArray[i][k];

          if (isAlsoTree) {
            const distance = k - j;

            // check if is a square
            if (i + distance > rows) {
              // nothing
            } else {
              const isBottomLeftATree = treesArray[i + distance][j];
              const isBottomRightATree = treesArray[i + distance][k];

              if (isBottomLeftATree && isBottomRightATree) {
                result++;
              }
            }
          }
        }
      }
    }
  }

  console.log(result);
} catch (err) {
  console.error(err);
}
