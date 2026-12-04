import * as utils from "../utils.mjs";
import { dirname } from "path";
import { fileURLToPath } from "url";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const exampleInput = utils.readInput(scriptDirectory, "example.txt");
const puzzleInput = utils.readInput(scriptDirectory, "input.txt");

function solve(input) {
  // Part 1
  let p1 = 0;

  const height = input.length;
  const width = input[0].length;

  const grid = {};
  const trees = new Array(height).fill(0).map(() => []);
  const get = (x, y) => grid[`${x},${y}`];
  const set = (x, y, v) => (grid[`${x},${y}`] = v);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (input[y][x] === "#") {
        trees[y].push(x);
        set(x, y, input[y][x]);
      }
    }
  }

  const squares = [];
  for (let y = 0; y < height; y++) {
    for (let i1 = 0; i1 < trees[y].length; i1++) {
      for (let i2 = i1 + 1; i2 < trees[y].length; i2++) {
        const x1 = trees[y][i1];
        const x2 = trees[y][i2];
        const squareSize = x2 - x1;
        const y2 = y + squareSize;
        if (y2 < height && trees[y2]?.includes(x1) && trees[y2]?.includes(x2)) {
          squares.push({ x1, y1: y, x2, y2 });
        }
      }
    }
  }

  p1 = squares.length;

  // Part 2
  let shiftedSquares = 0;
  for (let y1 = 0; y1 < height; y1++) {
    for (let x1 of trees[y1]) {
      for (let y2 = y1; y2 < height; y2++) {
        for (let x2 of trees[y2].filter(x => x > x1)) {
          const d1 = x2 - x1;
          const d2 = y2 - y1;
          const x3 = x2 - d2;
          const y3 = y2 + d1;
          const x4 = x1 - d2;
          const y4 = y1 + d1;
          if (get(x3, y3) && get(x4, y4)) {
            shiftedSquares++;
          }
        }
      }
    }
  }

  return { p1, p2: shiftedSquares };
}

console.log("example:", solve(exampleInput));
console.log(" puzzle:", solve(puzzleInput));
