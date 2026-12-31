function lowestElement(arr, x, y) {
  let lowest = arr[x][y];
  for (const row of arr.slice(Math.max(0, x - 1), x + 2)) {
    lowest = Math.min(lowest, ...row.slice(Math.max(0, y - 1), y + 2));
  }
  return lowest;
}

module.exports = lowestElement;
