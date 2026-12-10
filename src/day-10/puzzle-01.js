const fs = require("node:fs");

const grids = [[]];

const getGridItem = (grid, i, j) => {
  if (i < 0 || j < 0 || i >= grid.length || j >= grid[0].length) {
    return "#";
  }

  return grid[i][j];
};

const shortestPathToShelter = (grid, i, j, visitedLocations) => {
  visitedLocations[`${i}-${j}`] = true;

  if (getGridItem(grid, i, j) === "S") {
    return 0;
  }

  let shortestDistance;

  const top = getGridItem(grid, i - 1, j);
  const left = getGridItem(grid, i, j - 1);
  const right = getGridItem(grid, i, j + 1);
  const bottom = getGridItem(grid, i + 1, j);

  if ([".", "S"].includes(top) && !visitedLocations[`${i - 1}-${j}`]) {
    const topDistance =
      1 + shortestPathToShelter(grid, i - 1, j, visitedLocations);

    if (!shortestDistance || topDistance < shortestDistance) {
      shortestDistance = topDistance;
    }
  }

  if ([".", "S"].includes(left) && !visitedLocations[`${i}-${j - 1}`]) {
    const leftDistance =
      1 + shortestPathToShelter(grid, i, j - 1, visitedLocations);

    if (!shortestDistance || leftDistance < shortestDistance) {
      shortestDistance = leftDistance;
    }
  }

  if ([".", "S"].includes(right) && !visitedLocations[`${i}-${j + 1}`]) {
    const rightDistance =
      1 + shortestPathToShelter(grid, i, j + 1, visitedLocations);

    if (!shortestDistance || rightDistance < shortestDistance) {
      shortestDistance = rightDistance;
    }
  }

  if ([".", "S"].includes(bottom) && !visitedLocations[`${i + 1}-${j}`]) {
    const bottomDistance =
      1 + shortestPathToShelter(grid, i + 1, j, visitedLocations);

    if (!shortestDistance || bottomDistance < shortestDistance) {
      shortestDistance = bottomDistance;
    }
  }

  return shortestDistance;
};
try {
  const data = fs.readFileSync("puzzle-01-input.txt", "utf8");

  // load maps into array
  const lines = data.split("\n");

  for (const line of lines) {
    if (line === "") {
      grids.push([]);
      continue;
    }

    grids[grids.length - 1].push(line.split(""));
  }

  let result = 1;
  for (const grid of grids) {
    const robots = [];

    for (let i = 0; i < grid.length; i++) {
      for (let j = 0; j < grid[0].length; j++) {
        if (grid[i][j] === "@") {
          robots.push({ i, j });
        }
      }
    }

    let allRobotsDistance = 0;
    for (const robot of robots) {
      const distance = shortestPathToShelter(grid, robot.i, robot.j, {});
      allRobotsDistance += distance;
    }

    result *= allRobotsDistance;
  }

  console.log("Total minimum distance:", result);
} catch (err) {
  console.error(err);
}
