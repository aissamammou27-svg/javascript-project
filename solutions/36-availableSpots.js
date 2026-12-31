function availableSpots(arr, num) {
  const matches = value => (value - num) % 2 === 0;
  let spots = 0;
  for (let i = 1; i < arr.length; i++) {
    if (matches(arr[i - 1]) || matches(arr[i])) spots++;
  }
  return spots;
}

module.exports = availableSpots;
