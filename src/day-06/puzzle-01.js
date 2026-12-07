const fs = require("node:fs");

let wires = {};
const grid = [];
let columnIndex = 0;

const followEdge = (gridIndex, currentWire) => {
  grid.push([currentWire]);

  const wireConnections = wires[currentWire];
  let nextWire = wireConnections[0];

  while (nextWire !== undefined) {
    grid[gridIndex].push(nextWire);

    nextWire = wires[nextWire]
      .filter((w) => w !== grid[gridIndex][columnIndex])
      .find(
        (w) =>
          (wires[nextWire].length === 3 && wires[w].length === 3) ||
          wires[w].length === 2,
      );

    columnIndex++;
  }
};

const nextRow = (gridStartIndex) => {
  let columnIndex = 1;

  const startAlreadyUsedConnections =
    gridStartIndex === 0
      ? [grid[gridStartIndex][1]]
      : [grid[gridStartIndex - 1][0], grid[gridStartIndex][1]];

  const startWire = grid[gridStartIndex][0];
  const nextRowWire = wires[startWire].find(
    (w) => !startAlreadyUsedConnections.includes(w),
  );

  nextWire =
    wires[nextRowWire].length === 2
      ? wires[nextRowWire].find((w) => w !== startWire)
      : wires[nextRowWire].find((w) => wires[w].length === 4);
  grid.push([nextRowWire]);

  while (nextWire !== undefined) {
    grid[gridStartIndex + 1].push(nextWire);
    columnIndex++;

    nextWire = wires[nextWire].find(
      (w) =>
        wires[w].includes(grid[gridStartIndex][columnIndex]) &&
        w !== grid[gridStartIndex][columnIndex - 1],
    );
  }

  const isCorner = wires[nextRowWire].length === 2;

  return isCorner;
};

try {
  const data = fs.readFileSync("puzzle-01-input.txt", "utf8");

  // load wire connections into array
  const wireConnections = data.split("\n");

  // load the wire data into an object and make the connections bidirectional
  for (const wireConnection of wireConnections) {
    const wireParts = wireConnection.split("-");
    const connections = wireParts[1].split(",");

    wires[wireParts[0]] = [...(wires[wireParts[0]] || []), ...connections];

    for (const connection of connections) {
      wires[connection] = [...(wires[connection] || []), wireParts[0]];
    }
  }

  // find first corner
  const corner = Object.entries(wires).find((entry) => entry[1].length === 2);

  // map the connected edge to a matrix grid array
  followEdge(0, corner[0]);

  // loop though the rows using the first edge as a way to detect the correct order
  let hasFinished = false;
  let rowIndex = 0;

  while (hasFinished === false) {
    hasFinished = nextRow(rowIndex);
    rowIndex++;
  }

  // get the exact middle row and column
  const middleRow = Math.floor(grid.length / 2);
  const middleCol = Math.floor(grid[0].length / 2);

  console.log({ result: grid[middleRow][middleCol] });
} catch (err) {
  console.error(err);
}
