import * as utils from "../utils.mjs";
import { dirname } from "path";
import { fileURLToPath } from "url";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const exampleInput = utils.readInput(scriptDirectory, "example.txt");
const puzzleInput = utils.readInput(scriptDirectory, "input.txt");

function solve(input) {
  // Part 1
  let p1 = 0;
  let tally = {};

  for (const line of input) {
    tally[line] = (tally[line] || 0) + 1;
  }

  const entries = [...Object.entries(tally)].orderBy(x => -x[1]);
  const top = entries.slice(0, 3).map(x => +x[0]);
  console.log(top);
  p1 = top.product();

  // Part 2
  let p2 = 0;
  const bottom = entries.slice(-3).map(x => +x[0]);
  console.log(bottom);
  p2 = bottom.product();

  return { p1, p2 };
}

console.log("example:", solve(exampleInput));
console.log(" puzzle:", solve(puzzleInput));
