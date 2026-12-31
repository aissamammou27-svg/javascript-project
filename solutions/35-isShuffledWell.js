function isShuffledWell(arr) {
  for (let i = 2; i < arr.length; i++) {
    const step = arr[i] - arr[i - 1];
    if (Math.abs(step) === 1 && arr[i - 1] - arr[i - 2] === step) return false;
  }
  return true;
}

module.exports = isShuffledWell;
