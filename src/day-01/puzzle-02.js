const fs = require("node:fs");

try {
  const data = fs.readFileSync("puzzle-01-input.txt", "utf8");
  const labels = data.split("\n");
  const labelCounts = {};

  // count instances of labels
  for (const label of labels) {
    labelCounts[label] = (labelCounts[label] ?? 0) + 1;
  }

  // sort counts
  const sortable = [];
  for (const entry of Object.entries(labelCounts)) {
    if (entry[0] !== "") {
      sortable.push(entry);
    }
  }

  sortable.sort((a, b) => a[1] - b[1]);

  // get three least common labels
  const label1 = sortable[0][0];
  const label2 = sortable[1][0];
  const label3 = sortable[2][0];

  // // multiply them together
  const result = label1 * label2 * label3;

  console.log(result);
} catch (err) {
  console.error(err);
}
