import * as utils from "../utils.mjs";
import { dirname } from "path";
import { fileURLToPath } from "url";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const exampleInput = utils.readInput(scriptDirectory, "example.txt");
const puzzleInput = utils.readInput(scriptDirectory, "input.txt");

function solve(input) {
  // Part 1
  const press = (a) => (value) =>
    value == BigInt(0) ? a : BigInt(value.toString() + a.toString());

  const multiply = (a) => (value) => value * a;

  const devide = (a) => (value) => value / a;

  const replace = (a, b) => (value) =>
    BigInt(value.toString().replace(new RegExp(a.toString(), "g"), b.toString()));

  const oct = (value) => BigInt(value.toString(8));

  const bksp = (value) => BigInt(value.toString().slice(0, -1));

  let buttons = [];
  for (let str of input[0].slice(1, -1).split("] [")) {
    if (str[0] === "*") {
      buttons.push(multiply(BigInt(str.slice(1))));
    } else if (str[0] === "/") {
      buttons.push(devide(BigInt(str.slice(1))));
    } else if (str.includes("->")) {
      const [a, b] = str.split("->").map(BigInt);
      buttons.push(replace(a, b));
    } else if (str === "oct") {
      buttons.push(oct);
    } else if (str === "bksp") {
      buttons.push(bksp);
    } else {
      buttons.push(press(BigInt(str)));
    }
  }

  const findNumbers = (maxPress) => {
    let possibleNumbers = new Set();

    const covered = new Set();

    const dfs = (value, pressCount) => {
      if (pressCount > maxPress) return;

      const key = `${value}-${pressCount}`;
      if (covered.has(key)) return;
      covered.add(key);

      possibleNumbers.add(value);
      for (let button of buttons) {
        dfs(button(value), pressCount + 1);
      }
    };

    dfs(BigInt(0), 0);
    return possibleNumbers;
  };

  const p1 = findNumbers(3)
    .values()
    .reduce((acc, val) => acc + val, BigInt(0));

  // Part 2
  const findAllNumbers = (maxLength) => {
    let possibleNumbers = new Set();

    const dfs = (value) => {
      if (possibleNumbers.has(value)) return;

      possibleNumbers.add(value);

      for (let button of buttons) {
        const newValue = button(value);
        if (newValue.toString().length <= maxLength) {
          dfs(newValue);
        }
      }
    };

    dfs(BigInt(0));
    return possibleNumbers;
  };
  const p2 = findAllNumbers(4)
    .values()
    .reduce((acc, val) => acc + val, BigInt(0));

  return { p1, p2 };
}

console.log("example:", solve(exampleInput));
console.log(" puzzle:", solve(puzzleInput));
