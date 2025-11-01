const { mergeTimeRanges } = require('./my-module');

// Sample input
const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];

// Example threshold
const threshold = 200;

// Run the function and log result
const result = mergeTimeRanges(ranges, threshold);
console.log("Merged Time Ranges:", result);
