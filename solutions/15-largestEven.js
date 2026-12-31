function largestEven(nums) {
  let largest = null;
  for (const num of nums) {
    if (num % 2 === 0 && (largest === null || num > largest)) {
      largest = num;
    }
  }
  return largest === null ? -1 : largest;
}

module.exports = largestEven;
