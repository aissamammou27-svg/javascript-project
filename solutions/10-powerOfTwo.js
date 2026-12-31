function powerOfTwo(num) {
  if (!Number.isInteger(num) || num < 1) return false;
  while (num % 2 === 0) {
    num /= 2;
  }
  return num === 1;
}

module.exports = powerOfTwo;
