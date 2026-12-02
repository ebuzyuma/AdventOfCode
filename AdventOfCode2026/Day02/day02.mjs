import * as utils from "../utils.mjs";
import { dirname } from "path";
import { fileURLToPath } from "url";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const exampleInput = utils.readInput(scriptDirectory, "example.txt");
const puzzleInput = utils.readInput(scriptDirectory, "input.txt");

function solve(input) {
  // Part 1
  // roygbv
  const colors = ["r", "o", "y", "g", "b", "v"];
  const indexes = colors.reduce((acc, color, index) => {
    acc[color] = index;
    return acc;
  }, {});

  const execute = (program) => {
    let pos = 0;
    let current = "r";

    for (const instruction of program) {
      let delta = (colors.length + indexes[instruction] - indexes[current]) % colors.length;
      if (delta === 0) {
        delta = colors.length;
      }
      pos += delta;
      current = instruction;
    }

    return pos;
  }

  const p1 = execute(input[0].split(""));

  // Part 2
  const order = "rvbgyo".split("").reduce((acc, color, index) => {
    acc[color] = index;
    return acc;
  }, {});

  const newProgram = input[0].split("").sort((a, b) => order[a] - order[b]);
  const p2 = execute(newProgram);

  return { p1, p2 };
}

console.log("example:", solve(exampleInput));
console.log(" puzzle:", solve(puzzleInput));
