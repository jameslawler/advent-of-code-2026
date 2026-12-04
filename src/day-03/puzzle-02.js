const fs = require("node:fs");

try {
  const data = fs.readFileSync("puzzle-02-input.txt", "utf8");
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
        for (let k = i; k < treesArray.length; k++) {
          for (let l = j + 1; l < treesArray[k].length; l++) {
            const isAlsoTree = treesArray[k][l];

            if (isAlsoTree) {
              const distanceVertical = k - i;
              const distanceHorizonal = l - j;
              const bottomLeftRow = i + distanceHorizonal;
              const bottomLeftCol = j - distanceVertical;
              const bottomRightRow = i + distanceHorizonal + distanceVertical;
              const bottomRightCol = j - distanceVertical + distanceHorizonal;

              // check if is a square
              if (bottomLeftRow <= rows && bottomRightRow <= rows) {
                const isBottomLeftATree =
                  treesArray[bottomLeftRow][bottomLeftCol];
                const isBottomRightATree =
                  treesArray[bottomRightRow][bottomRightCol];

                if (isBottomLeftATree && isBottomRightATree) {
                  result++;
                }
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
