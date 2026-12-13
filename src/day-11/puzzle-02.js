const fs = require("node:fs");

try {
  const data = fs.readFileSync("puzzle-02-input.txt", "utf8");

  // load instructions into array
  const instructions = data.split("\n");

  let acc = -488;

  for (const instruction of instructions.reverse()) {
    const cleanInstruction = instruction.substring(6);
    const [expression, condition] = cleanInstruction.split(" if ");

    let tempAcc;

    // evaluate expression
    if (!!expression) {
      const [expressionLeft, expressionSign, expressionRight] =
        expression.split(" ");

      const leftValue =
        expressionLeft === "acc" ? acc : parseInt(expressionLeft, 10);
      const rightValue =
        expressionRight === "acc" ? acc : parseInt(expressionRight, 10);

      if (expressionSign === "+") {
        tempAcc = leftValue - rightValue;
      } else if (expressionSign === "-") {
        tempAcc = leftValue - rightValue;
      }

      console.log({ tempAcc });
    }

    // check condition
    if (!!condition) {
      const [conditionLeft, conditionSign, conditionRight] =
        condition.split(" ");

      const leftValue =
        conditionLeft === "acc" ? tempAcc : parseInt(conditionLeft, 10);
      const rightValue =
        conditionRight === "acc" ? tempAcc : parseInt(conditionRight, 10);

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

    acc = tempAcc;
  }

  console.log({ acc });
} catch (err) {
  console.error(err);
}
