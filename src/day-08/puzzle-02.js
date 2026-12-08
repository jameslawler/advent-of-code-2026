// calculates how many steps are needed to reach a total
const calculateStepsNeeded = (total) => {
  const step1 = total * 8 + 1;
  const step2 = Math.sqrt(step1);
  const step3 = (step2 - 1) / 2;

  return Math.floor(step3);
};

// calculate the total from steps
const calculateTotalFromSteps = (steps) => {
  const step1 = steps * (steps + 1);

  return step1 / 2;
};

try {
  const passwordSeed = "rbpvndfg";
  const passwordStart = 100000000001626;
  const passwordLength = 16;

  // calculate the stpes needed and password seed length needed to extract the password
  const stepsNeeded = calculateStepsNeeded(passwordStart);
  const passwordSeedLengthNeeded = passwordSeed.length + stepsNeeded * 2;

  let fullPasswordSeed = passwordSeed;
  let step = 0;

  // generate the password seed until the needed seed length is reached
  while (fullPasswordSeed.length < passwordSeedLengthNeeded) {
    const seedExtension = fullPasswordSeed.substring(step, step + step + 1);
    const reverseSeedExtension = seedExtension.split("").reverse().join("");
    fullPasswordSeed = fullPasswordSeed + reverseSeedExtension;
    step++;
  }

  // take a slide of the password based on the size of the next step
  const passwordSlice = fullPasswordSeed
    .substring(stepsNeeded, stepsNeeded + stepsNeeded)
    .split("")
    .reverse()
    .join("");

  const stepsTotal = calculateTotalFromSteps(stepsNeeded) + passwordSeed.length;
  const passwordStartOffset = passwordStart - stepsTotal - 1;

  // slice and display the actual password based on the offsets
  console.log(
    "password:",
    passwordSlice.substring(
      passwordStartOffset - 1,
      passwordStartOffset - 1 + passwordLength,
    ),
  );
} catch (err) {
  console.error(err);
}
