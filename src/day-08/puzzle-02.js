try {
  const passwordSeed = "rbpvndfg";
  const passwordStart = 1626;
  const passwordLength = 16;

  let fullPasswordSeed = passwordSeed;
  let step = 0;

  while (fullPasswordSeed.length < passwordStart + passwordLength) {
    const seedExtension = fullPasswordSeed.substring(step, step + step + 1);
    const reverseSeedExtension = seedExtension.split("").reverse().join("");
    fullPasswordSeed = fullPasswordSeed + reverseSeedExtension;
    step++;
    console.log(fullPasswordSeed.length);
  }

  const password = fullPasswordSeed.substring(
    passwordStart - 1,
    passwordStart - 1 + passwordLength,
  );

  console.log("Step:", step);
  console.log("Password:", fullPasswordSeed);
} catch (err) {
  console.error(err);
}
