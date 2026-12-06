import * as utils from "../utils.mjs";
import { dirname } from "path";
import { fileURLToPath } from "url";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const exampleInput = utils.readInput(scriptDirectory, "example.txt");
const puzzleInput = utils.readInput(scriptDirectory, "input.txt");

function solve(input, positions, target) {
  // Part 1
  const connections = {};
  const addConnection = (a, b) => {
    if (!connections[a]) connections[a] = [];
    connections[a].push(b);
    connections[b] = connections[b] || [];
    connections[b].push(a);
  };
  for (let line of input) {
    const [a, bb] = line.split("-");
    bb.split(",").forEach((b) => {
      addConnection(a, b);
    });
  }

  const corners = Object.entries(connections)
    .filter(([k, v]) => v.length == 2)
    .map(([k, v]) => k);

  const goSide = (start, corners, visited) => {
    const side = [start];
    let curr = start;
    while (curr === start || !corners.includes(curr)) {
      const next = connections[curr].find(
        (c) => !visited.includes(c) && !side.includes(c) && connections[c].length <= 3,
      );
      if (!next) throw new Error(`No next node found for ${curr}`);
      curr = next;
      side.push(next);
    }

    return side;
  };

  const side1 = goSide(corners[0], corners, []);
  const side2 = goSide(side1.at(-1), corners, [...side1]);
  const side3 = goSide(side2.at(-1), corners, [...side2]);
  const side4 = goSide(side3.at(-1), corners, [...side3]);

  const size = side1.length;
  const grid = new Array(size).fill(0).map((_) => new Array(size));
  grid[0] = [...side1];
  side2.forEach((a, i) => (grid[i][size - 1] = a));
  grid[size - 1] = side3.toReversed();
  side4.toReversed().forEach((a, i) => (grid[i][0] = a));

  for (let i = 1; i < size - 1; i++) {
    for (let j = 1; j < size - 1; j++) {
      const top = grid[i - 1][j];
      const left = grid[i][j - 1];
      const topLeft = grid[i - 1][j - 1];
      const curr = connections[top].find((a) => a != topLeft && connections[left].includes(a));
      grid[i][j] = curr;
    }
  }

  const mid = (size - 1) / 2;
  const p1 = grid[mid][mid];

  // Part 2
  let p2 = 0;

  const rotate = (grid) => {
    const result = new Array(size).fill(0).map((_) => new Array(size));
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        result[j][size - i - 1] = grid[i][j];
      }
    }

    return result;
  };

  const flipOverX = (grid) => {
    const result = new Array(size).fill(0).map((_) => new Array(size));
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        result[j][i] = grid[i][j];
      }
    }

    return result;
  };

  const flipOverY = (grid) => grid.toReversed().map((x) => [...x]);

  const findCords = (grid, t) => {
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        if (grid[i][j] == t) {
          return [i, j];
        }
      }
    }
  };

  const isAligned = (grid) => {
    const cords = [1, 2, 3].map((t) => findCords(grid, t));

    const dx = new Set(positions.map((t, i) => t[0] - cords[i][0]));
    const dy = new Set(positions.map((t, i) => t[1] - cords[i][1]));

    return dx.size === 1 && dy.size === 1;
  };

  const findAligned = (grid) => {
    if (isAligned(grid)) return grid;

    const flipX = flipOverX(grid);
    if (isAligned(flipX)) return flipX;

    const flipY = flipOverY(grid);
    if (isAligned(flipY)) return flipY;

    const next = rotate(grid);
    return findAligned(next);
  };

  const good = findAligned(grid);
  const pos1 = findCords(good, 1);
  const dx = positions[0][0] - pos1[0];
  const dy = positions[0][1] - pos1[1];
  const targetPos = findCords(good, target);
  p2 = `${targetPos[0] + dx},${targetPos[1] + dy}`;

  return { p1, p2 };
}

console.log(
  "example:",
  solve(
    exampleInput,
    [
      [11, 20],
      [10, 22],
      [12, 20],
    ],
    7,
  ),
);
console.log(
  " puzzle:",
  solve(
    puzzleInput,
    [
      [47, 30],
      [29, 59],
      [56, 35],
    ],
    2026,
  ),
);
