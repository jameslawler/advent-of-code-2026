const fs = require("node:fs");

const pressButton = (button, result) => {
  result = `${result}`;

  if (button.startsWith("*")) {
    const buttonValue = button.substring(1, button.length);
    return result * buttonValue;
  } else if (button.startsWith("/")) {
    const buttonValue = button.substring(1, button.length);
    return Math.floor(result / buttonValue);
  } else if (button.includes("->")) {
    const convertValues = button.split("->");
    return result.replaceAll(convertValues[0], convertValues[1]);
  } else if (button === "oct") {
    return parseInt(result).toString(8);
  } else if (button === "bksp") {
    if (result.length === 1) {
      return "0";
    } else {
      return result.substring(0, result.length - 1);
    }
  } else {
    if (result === "0") {
      return button;
    } else {
      return `${result}${button}`;
    }
  }
};

const permutateButtons = (buttons, numberOfPresses) => {
  if (numberOfPresses === 1) {
    return buttons.map((button) => [button]);
  }

  const newButtons = [];

  for (const button of buttons) {
    const childButtons = permutateButtons(buttons, numberOfPresses - 1);

    for (const childButton of childButtons) {
      if (Array.isArray(childButton)) {
        newButtons.push([button, childButton].flat());
      } else {
        newButtons.push([button, childButton]);
      }
    }
  }

  return newButtons;
};

try {
  const data = fs.readFileSync("puzzle-02-input.txt", "utf8");
  let result = {
    0: "No button pressed",
  };

  // load buttons into array
  const buttons = data.replaceAll("[", "").replaceAll("]", "").split(" ");

  for (let i = 1; i <= 7; i++) {
    const allButtons = permutateButtons(buttons, i);

    console.log(
      "number of buttons:",
      i,
      "total permutations:",
      allButtons.length,
    );

    for (const buttonCombination of allButtons) {
      let microwaveValue = "0";

      for (const button of buttonCombination) {
        const possibleMicrowareValue = pressButton(button, microwaveValue);

        if (possibleMicrowareValue.length <= 4) {
          microwaveValue = possibleMicrowareValue;
        }
      }

      if (!result[microwaveValue]) {
        result[microwaveValue] = buttonCombination.join(",");
      }
    }
  }

  let resultTotal = 0;
  for (const entry of Object.entries(result)) {
    console.log(entry);

    resultTotal += parseInt(entry[0]);
  }

  console.log(resultTotal);
} catch (err) {
  console.error(err);
}
