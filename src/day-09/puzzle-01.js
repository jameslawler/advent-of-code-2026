const fs = require("node:fs");

const getGridItem = (grid, i, j) => {
  if (i < 0 || j < 0 || i >= grid.length || j >= grid[0].length) {
    return "#";
  }

  return grid[i][j];
};

const isTopLeft = (grid, i, j) => {
  const isCorner = i === 0 && j === 0;

  if (isCorner) {
    return true;
  }

  const isNextToCorner =
    ["J", "#", "L", "-"].includes(getGridItem(grid, i - 1, j)) &&
    ["7", "|"].includes(getGridItem(grid, i, j - 1));

  if (isNextToCorner) {
    return true;
  }

  return (
    ["J", "#", "L", "-"].includes(getGridItem(grid, i - 1, j)) &&
    ["7", "-"].includes(getGridItem(grid, i, j + 1)) &&
    ["L", "|"].includes(getGridItem(grid, i + 1, j))
  );
};

const isTopRight = (grid, i, j) => {
  const isCorner = i === 0 && j === grid[0].length - 1;

  if (isCorner) {
    return true;
  }

  const isNextToCorner =
    ["J", "#", "L", "-"].includes(getGridItem(grid, i - 1, j)) &&
    ["F", "|"].includes(getGridItem(grid, i, j + 1));

  if (isNextToCorner) {
    return true;
  }

  return (
    ["J", "#", "L", "-"].includes(getGridItem(grid, i - 1, j)) &&
    ["F", "-"].includes(getGridItem(grid, i, j - 1)) &&
    ["J", "|"].includes(getGridItem(grid, i + 1, j))
  );
};

const isBottomLeft = (grid, i, j) => {
  const isCorner = i === grid.length - 1 && j === 0;

  if (isCorner) {
    return true;
  }

  const isNextToCorner =
    ["F", "#", "7", "-"].includes(getGridItem(grid, i + 1, j)) &&
    ["J", "|"].includes(getGridItem(grid, i, j - 1));

  if (isNextToCorner) {
    return true;
  }

  return (
    ["F", "#", "7", "-"].includes(getGridItem(grid, i + 1, j)) &&
    ["J", "-"].includes(getGridItem(grid, i, j + 1)) &&
    ["F", "|"].includes(getGridItem(grid, i - 1, j))
  );
};

const isBottomRight = (grid, i, j) => {
  const isCorner = i === grid.length - 1 && j === grid[0].length - 1;

  if (isCorner) {
    return true;
  }

  const isNextToCorner =
    ["F", "#", "7", "-"].includes(getGridItem(grid, i + 1, j)) &&
    ["L", "|"].includes(getGridItem(grid, i, j + 1));

  if (isNextToCorner) {
    return true;
  }

  return (
    ["F", "#", "7", "-"].includes(getGridItem(grid, i + 1, j)) &&
    ["L", "-"].includes(getGridItem(grid, i, j - 1)) &&
    ["7", "|"].includes(getGridItem(grid, i - 1, j))
  );
};

const getConnectorLine = (grid, i, j) => {
  const top = getGridItem(grid, i - 1, j);
  const bottom = getGridItem(grid, i + 1, j);
  const left = getGridItem(grid, i, j - 1);
  const right = getGridItem(grid, i, j + 1);

  const isHorizontal =
    (["#", "-"].includes(top) && ["#", "-"].includes(bottom)) ||
    (["F", "L", "-"].includes(left) && ["7", "J", "-"].includes(right));
  const isVertical =
    (["#", "|"].includes(left) && ["#", "|"].includes(right)) ||
    (["F", "7", "|"].includes(top) && ["L", "J", "|"].includes(bottom));

  return isHorizontal ? "-" : isVertical ? "|" : ".";
};

try {
  const data = fs.readFileSync("puzzle-01-input.txt", "utf8");

  // load traces map into array
  const lines = data.split("\n");
  const grid = [];

  for (const line of lines) {
    grid.push(line.split(""));
  }

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      const trace = grid[i][j];

      if (trace !== ".") {
        continue;
      }

      if (isTopLeft(grid, i, j)) {
        grid[i][j] = "F";
      } else if (isTopRight(grid, i, j)) {
        grid[i][j] = "7";
      } else if (isBottomLeft(grid, i, j)) {
        grid[i][j] = "L";
      } else if (isBottomRight(grid, i, j)) {
        grid[i][j] = "J";
      }
    }
  }

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      const trace = grid[i][j];

      if (trace !== ".") {
        continue;
      }

      grid[i][j] = getConnectorLine(grid, i, j);
    }
  }

  for (let i = 0; i < grid.length; i++) {
    let line = "";
    for (let j = 0; j < grid[i].length; j++) {
      const trace = grid[i][j];
      line += trace;
    }
    console.log(line);
    line = "";
  }
} catch (err) {
  console.error(err);
}
