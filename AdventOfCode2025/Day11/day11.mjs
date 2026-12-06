import * as utils from "../utils.mjs";
import { dirname } from "path";
import { fileURLToPath, pathToFileURL } from "url";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const exampleInput = utils.readInput(scriptDirectory, "example.txt");
const puzzleInput = utils.readInput(scriptDirectory, "input.txt");

function solve(input) {
  // Part 1
  const devices = {};
  for (let line of input) {
    const [a, b] = line.split(": ");
    devices[a] = b.split(" ");
  }

  let p1 = 0;
  if (devices["you"]) {
    const toVisit = ["you"];
    while (toVisit.length > 0) {
      const v = toVisit.pop();
      const next = devices[v];
      if (next[0] === "out") {
        p1++;
      } else {
        toVisit.push(...next);
      }
    }
  }

  // Part 2
  const memo = {};
  const findPaths = (from, path) => {
    if (memo[from]) {
      const res = memo[from];
      // const res = memo[key].map((s) => [from, ...s]);
      return res;
    }

    const next = devices[from];
    if (!next) return [];
    if (next[0] === "out") {
      return {
        all: 1,
        withDac: from === "dac" ? 1 : 0,
        withFft: from === "fft" ? 1 : 0,
        withBoth: 0,
      };
      // return [[from, "out"]];
    } else {
      const nextPath = [...path, from];
      const res = {
        all: 0,
        withDac: 0,
        withFft: 0,
        withBoth: 0,
      };
      for (let n of next) {
        const sub = findPaths(n, nextPath);
        res.all += sub.all;
        res.withDac += sub.withDac;
        res.withFft += sub.withFft;
        res.withBoth += sub.withBoth;
        if (n === "dac") {
          if (sub.withFft > 0) {
            res.withBoth += sub.withFft;
          }
          res.withDac += sub.all;
        } else if (n === "fft") {
          if (sub.withDac > 0) {
            res.withBoth += sub.withDac;
          }
          res.withFft += sub.all;
        }
      }
      memo[from] = res;
      return res;
    }
  };

  const allPaths = findPaths("svr", []);
  const p2 = allPaths.withBoth;

  return { p1, p2 };
}

console.log("example:", solve(exampleInput));
console.log(" puzzle:", solve(puzzleInput));
