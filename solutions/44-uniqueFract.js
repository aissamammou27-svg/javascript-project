function uniqueFract() {
  const fractions = new Set();
  for (let d = 2; d <= 9; d++) {
    for (let n = 1; n < d; n++) fractions.add(n / d);
  }
  // Each fraction pairs with its complement, so the mean is one half.
  return fractions.size / 2;
}

module.exports = uniqueFract;
