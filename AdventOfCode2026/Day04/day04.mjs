import * as utils from "../utils.mjs";
import { dirname } from "path";
import { fileURLToPath } from "url";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const exampleInput = utils.readInput(scriptDirectory, "example.txt");
const puzzleInput = utils.readInput(scriptDirectory, "input.txt");

function solve(input) {
  // Part 1
  let p1 = 0;

  const findMin = (barcode) => {
    barcode = barcode.replace(/^\?+|\?+$/g, "");
    if (barcode.length <= 0) {
      return 1;
    }

    const letters = barcode.split("");
    const positions = {};
    for (let i = 0; i < letters.length; i++) {
      const letter = letters[i];
      if (letter === "?") continue;
      if (!positions[letter]) positions[letter] = [];
      positions[letter].push(i);
    }

    for (let minSize = Object.keys(positions).length; minSize < barcode.length; minSize++) {
      let repeat = [];
      Object.values(positions).map(p => new Set(p.map(x => x % minSize))).forEach(set => {
        repeat.push(...set);
      });

      if (repeat.length === new Set(repeat).size) {
        return minSize;
      }
    }

    return barcode.length;
  };

  const minSizes = input.map(findMin);
  console.log(minSizes);
  p1 = minSizes.sum();

  // Part 2
  let p2 = 0;
  let barcode = "";
  for (let inputLine of input) {
    barcode += inputLine;
  }

  p2 = findMin(barcode);

  return { p1, p2 };
}

console.log("example:", solve(exampleInput));
console.log(" puzzle:", solve(puzzleInput));
