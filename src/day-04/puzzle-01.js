const fs = require("node:fs");

try {
  const data = fs.readFileSync("puzzle-01-input.txt", "utf8");
  let result = 0;

  // load barcodes into array
  const barcodes = data.split("\n");

  // determine repeating pattern
  for (const barcode of barcodes) {
    let failedToMatch = false;

    // split barcode into groups until a repeating pattern is reached
    for (let a = 1; a <= barcode.length; a++) {
      const barcodePatterns = [];
      failedToMatch = false;

      for (let i = 0; i < barcode.length; i = i + a) {
        const barcodePattern = barcode.substring(i, i + a);
        barcodePatterns.push(barcodePattern);
      }

      // check if each item in the barcode pattern is the same, with ? as wildcard
      for (let i = 0; i < barcodePatterns[0].length; i++) {
        let barcodeLetter;

        for (let j = 0; j < barcodePatterns.length; j++) {
          if (barcodeLetter === undefined || barcodeLetter === "?") {
            barcodeLetter = barcodePatterns[j][i];
          } else if (
            barcodePatterns[j][i] !== barcodeLetter &&
            barcodePatterns[j][i] !== "?" &&
            barcodePatterns[j][i] !== undefined
          ) {
            failedToMatch = true;
            break;
          }
        }

        if (failedToMatch) {
          break;
        }
      }

      if (!failedToMatch) {
        result += a;
        break;
      }
    }

    if (failedToMatch) {
      console.log("failed to match:", barcode);
    }
  }

  console.log(result);
} catch (err) {
  console.error(err);
}
