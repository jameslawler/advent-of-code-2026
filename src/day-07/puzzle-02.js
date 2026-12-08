const fs = require("node:fs");

const getInstructionFromText = (instructionText) => {
  if (instructionText.includes("is at")) {
    const instruction = instructionText.split(" is at ");

    return {
      type: "at",
      name: instruction[0],
      locationX: parseInt(instruction[1].split(",")[0]),
      locationY: parseInt(instruction[1].split(",")[1]),
    };
  }

  if (instructionText.includes("is between")) {
    const instruction = instructionText.split(" is between ");

    return {
      type: "between",
      name: instruction[0],
      location1: instruction[1].split(" and ")[0],
      location2: instruction[1].split(" and ")[1],
    };
  }

  const instruction = instructionText.split(" is ");
  const diff = instruction[1].split(" from ")[0];
  const from = instruction[1].split(" from ")[1];

  return {
    type: "is",
    name: instruction[0],
    diff1: parseInt(diff.split(",")[0].substring(1)),
    diff1Sign: diff.split(",")[0].substring(0, 1),
    diff2: parseInt(diff.split(",")[1].substring(1)),
    diff2Sign: diff.split(",")[1].substring(0, 1),
    from,
  };
};

const getLocation = (instructions, instructionName) => {
  const instructionGroup = instructions[instructionName];

  if (!instructionGroup) {
    return undefined;
  }

  for (const instruction of instructionGroup) {
    console.log("Trying to find instruction:", instruction.name);
    try {
      if (instruction.type === "at") {
        return {
          x: instruction.locationX,
          y: instruction.locationY,
        };
      }

      if (instruction.type === "between") {
        const location1 = getLocation(instructions, instruction.location1);
        const location2 = getLocation(instructions, instruction.location2);

        const xDiff =
          location1.x > location2.x
            ? location1.x - location2.x
            : location2.x - location1.x;

        const x =
          location1.x > location2.x
            ? location2.x + xDiff / 2
            : location1.x + xDiff / 2;

        const yDiff =
          location1.y > location2.y
            ? location1.y - location2.y
            : location2.y - location1.y;

        const y =
          location1.y > location2.y
            ? location2.y + yDiff / 2
            : location1.y + yDiff / 2;

        return {
          x,
          y,
        };
      }

      if (instruction.type === "is") {
        const fromLocation = getLocation(instructions, instruction.from);
        const diff1 = instruction.diff1;
        const diff2 = instruction.diff2;

        return {
          x:
            instruction.diff1Sign === "+"
              ? fromLocation.x + diff1
              : fromLocation.x - diff1,
          y:
            instruction.diff2Sign === "+"
              ? fromLocation.y + diff2
              : fromLocation.y - diff2,
        };
      }
    } catch (e) {
      console.log("bad path");
    }
  }
};

try {
  const data = fs.readFileSync("puzzle-02-input.txt", "utf8");

  // load instructions text into array
  const instructionsText = data.split("\n");
  const instructions = {};

  for (const instructionText of instructionsText) {
    const instruction = getInstructionFromText(instructionText);

    if (!!instructions[instruction.name]) {
      instructions[instruction.name].push(instruction);
    } else {
      instructions[instruction.name] = [instruction];
    }
  }

  // recursively look for the shovel
  const shovel = getLocation(instructions, "RDJ");

  console.log("Shovel is at:", shovel);
} catch (err) {
  console.error(err);
}
