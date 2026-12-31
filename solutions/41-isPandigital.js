function isPandigital(num) {
  return new Set(String(Math.abs(num))).size === 10;
}

module.exports = isPandigital;
