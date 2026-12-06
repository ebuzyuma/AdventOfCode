import * as utils from "../utils.mjs";
import { dirname } from "path";
import { fileURLToPath } from "url";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const exampleInput = utils.readInput(scriptDirectory, "example.txt");
const puzzleInput = utils.readInput(scriptDirectory, "input.txt");

function solve(input) {
  // Part 1
  const machines = [];
  const parseButton = (s) => s.slice(1, -1).split(",").map(Number);

  for (const line of input) {
    const s = line.split(" ");
    const m = {
      state: s[0].slice(1, -1).split(""),
      buttons: s.slice(1, -1).map(parseButton),
      joltage: s.slice(-1)[0].slice(1, -1).split(",").map(Number),
    };

    machines.push(m);
  }
  const toggleElement = (el) => (el === "#" ? "." : "#");
  const pressButton = (state, button) =>
    state
      .split("")
      .map((el, ind) => (button.includes(ind) ? toggleElement(el) : el))
      .join("");
  const findMinPress = (machine, index) => {
    let allOff = new Array(machine.state.length).fill(".").join("");
    let countsForState = {};
    countsForState[allOff] = 0;
    let toVisit = [allOff];
    while (toVisit.length > 0) {
      const state = toVisit.pop();
      const prevCount = countsForState[state];
      for (let button of machine.buttons) {
        const nextState = pressButton(state, button);
        if (!countsForState[nextState] || prevCount + 1 < countsForState[nextState]) {
          countsForState[nextState] = prevCount + 1;
          toVisit.push(nextState);
        }
      }
    }

    const count = countsForState[machine.state.join("")];
    return count;
  };
  let short = machines.map((machine, index) => findMinPress(machine, index));
  let p1 = short.sum();

  // Part 2
  // based on https://www.reddit.com/r/adventofcode/comments/1pk87hl/2025_day_10_part_2_bifurcate_your_way_to_victory/
  // reduce the problem using part 1 and considering numbers odd or even.
  const allPossibleStates = (state, buttons, pressed = []) => {
    if (buttons.length === 0) {
      return [{ state, buttons: pressed }];
    }

    const [button, ...rest] = buttons;

    const afterPress = pressButton(state, button);
    const result1 = allPossibleStates(afterPress, rest, [button, ...pressed]);

    const result2 = allPossibleStates(state, rest, pressed);

    return [...result1, ...result2];
  };

  const solveJoltage = (machine, index) => {
    // console.log("machine:", index);
    const possibleStatesArray = allPossibleStates(
      new Array(machine.state.length).fill(".").join(""),
      machine.buttons,
    );

    const statesMap = {};
    for (let { state, buttons } of possibleStatesArray) {
      statesMap[state] = statesMap[state] || [];

      const deductions = new Array(state.length).fill(0);
      buttons.forEach((button) => button.forEach((i) => deductions[i]--));

      statesMap[state].push({ buttons, deductions });
    }

    let dpMemo = {};
    function dp(remaining) {
      const key = remaining.join(",");
      if (dpMemo[key] !== undefined) {
        return dpMemo[key];
      }

      if (remaining.every((el) => el === 0)) {
        return 0;
      }

      if (remaining.some((el) => el < 0)) {
        return Infinity;
      }

      const p1State = remaining.map((el) => (el % 2 === 0 ? "." : "#")).join("");
      const p1ButtonsList = statesMap[p1State];
      if (!p1ButtonsList) {
        console.log("no buttons found for state:", p1State);
        dpMemo[key] = Infinity;
        return Infinity;
      }

      let minPresses = Infinity;
      for (let { buttons, deductions } of p1ButtonsList) {
        let afterPress = [...remaining].map((v,i) => v + deductions[i]);

        const nextRemaining = afterPress.map((el) => el / 2);
        const result = buttons.length + 2 * dp(nextRemaining);
        minPresses = Math.min(minPresses, result);
      }

      dpMemo[key] = minPresses;
      return minPresses;
    }

    const min = dp(machine.joltage);
    // console.log(" result:", min);
    return min;
  };

  let joltage = machines.map((machine, index) => solveJoltage(machine, index));
  // console.log("joltage:", joltage);
  let p2 = joltage.sum();

  return { p1, p2 };
}

console.log("example:", solve(exampleInput));
console.log(" puzzle:", solve(puzzleInput));
