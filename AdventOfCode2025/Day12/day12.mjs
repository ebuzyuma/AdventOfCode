import * as utils from "../utils.mjs";
import { dirname } from "path";
import { fileURLToPath } from "url";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const exampleInput = utils.readInput(scriptDirectory, "example.txt");
const puzzleInput = utils.readInput(scriptDirectory, "input.txt");

function solve(input) {
  // Part 1
  const split = input.splitBy("");
  const shapes = {};
  for (let shape of split.slice(0, -1)) {
    const n = shape[0].slice(0, 1);
    shapes[n] = shape.slice(1);
  }

  const boxes = split
    .last()
    .map((line) => line.split(": "))
    .map(([a, b]) => ({
      size: a,
      wide: Number(a.split("x")[0]),
      long: Number(a.split("x")[1]),
      presents: b.split(" ").map(Number),
    }));
  // .orderBy((x) => Number(`${x.width}${x.height}${x.presents.join("")}`));

  const canFit = (box) => {
    const total = box.presents.sum();
    const inWide = Math.floor(box.wide / 3);
    const inLong = Math.floor(box.long / 3);

    const freeFit = inWide * inLong;

    const wholeRest = total - freeFit;
    if (wholeRest <= 0) return "free fit";

    const bitsTaken = box.presents
      .map((k, i) => {
        const p = shapes[i];
        const taken = p
          .join("")
          .split("")
          .filter((x) => x === "#").length;
        return taken * k;
      })
      .sum();

    const bits = box.wide * box.long;
    const bitsRest = bits - bitsTaken;

    return bitsRest >= 0 ? "might fit" : "100% no fit";
  };

  const result = boxes.map(canFit);
  const group = {};
  result.forEach((value) => (group[value] = (group[value] || 0) + 1), {});

  console.log(group);

  // apparently in my puzzle input there is no results with might fit.
  if (group["might fit"] > 0) {
    console.log("complex fit algorithm is NOT IMPLEMENTED");
  }

  let p1 = group["free fit"];

  return { p1 };
}

console.log("example:", solve(exampleInput));
console.log(" puzzle:", solve(puzzleInput));
