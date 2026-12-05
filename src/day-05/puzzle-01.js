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

try {
  const data = fs.readFileSync("puzzle-01-input.txt", "utf8");
  let result = {
    0: "No button pressed",
  };

  // load buttons into array
  const buttons = data.replaceAll("[", "").replaceAll("]", "").split(" ");

  // go through all combinations
  for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
      for (let k = 0; k < buttons.length; k++) {
        const button1 = buttons[i];
        const button2 = buttons[j];
        const button3 = buttons[k];

        let microwaveValue = "0";
        microwaveValue = pressButton(button1, microwaveValue);
        microwaveValue = pressButton(button2, microwaveValue);
        microwaveValue = pressButton(button3, microwaveValue);

        if (!result[microwaveValue]) {
          result[microwaveValue] = `[${button1}] [${button2}] [${button3}]`;
        }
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
