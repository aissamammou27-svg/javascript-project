function getLength(arr) {
  let count = 0;
  for (const item of arr) {
    count += Array.isArray(item) ? getLength(item) : 1;
  }
  return count;
}

module.exports = getLength;
