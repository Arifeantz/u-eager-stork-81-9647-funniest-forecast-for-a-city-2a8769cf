// Funniest Forecast for a City That Isn't — make.fun entry.
// Writes one forecast line for the invented city of Cinderwick
// to /output/entry.txt. Deterministic: no input, no network, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

const forecast =
  "In Cinderwick, it rains embers at 200 degrees today. Brenda's washing dried, ironed and caught fire. Pegs advised.";

// The gate is 1 to 120 characters: never write a line that cannot pass it.
if (forecast.length < 1 || forecast.length > 120) {
  throw new Error(`Forecast is ${forecast.length} characters, must be 1-120.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", forecast, "utf8");
console.log(`Wrote ${forecast.length}-character forecast to /output/entry.txt`);
