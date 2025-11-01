/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {

  if (!ranges || ranges.length === 0) return [];

 
  ranges.sort((a, b) => a[0] - b[0]);

 
   const merged = [];
  let [currentStart, currentEnd] = ranges[0];

for (let i = 1; i < ranges.length; i++) {
    const [nextStart, nextEnd] = ranges[i];

    if (nextStart <= currentEnd + threshold) {
      
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
     
      merged.push([currentStart, currentEnd]);
      [currentStart, currentEnd] = [nextStart, nextEnd];
    }
  }


  merged.push([currentStart, currentEnd]);

  return merged;
};


module.exports = { mergeTimeRanges };
