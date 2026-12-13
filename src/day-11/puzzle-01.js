const fs = require("node:fs");

try {
  const data = fs.readFileSync("puzzle-01-input.txt", "utf8");

  // load instructions into array
  const instructions = data.split("\n");

  let acc = 2026;

  for (const instruction of instructions) {
    const cleanInstruction = instruction.substring(6);
    const [expression, condition] = cleanInstruction.split(" if ");

    // check condition
    if (!!condition) {
      const [conditionLeft, conditionSign, conditionRight] =
        condition.split(" ");

      const leftValue =
        conditionLeft === "acc" ? acc : parseInt(conditionLeft, 10);
      const rightValue =
        conditionRight === "acc" ? acc : parseInt(conditionRight, 10);

      if (conditionSign === "<") {
        if (leftValue >= rightValue) {
          continue;
        }
      } else if (conditionSign === ">") {
        if (leftValue <= rightValue) {
          continue;
        }
      }
    }

    // evaluate expression
    if (!!expression) {
      const [expressionLeft, expressionSign, expressionRight] =
        expression.split(" ");

      const leftValue =
        expressionLeft === "acc" ? acc : parseInt(expressionLeft, 10);
      const rightValue =
        expressionRight === "acc" ? acc : parseInt(expressionRight, 10);

      if (expressionSign === "+") {
        acc = leftValue + rightValue;
      } else if (expressionSign === "-") {
        acc = leftValue - rightValue;
      }
    }
  }

  console.log({ acc });
} catch (err) {
  console.error(err);
}
