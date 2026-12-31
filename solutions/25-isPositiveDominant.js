function isPositiveDominant(a) {
  let balance = 0;
  for (const value of new Set(a)) balance += Math.sign(value);
  return balance > 0;
}

module.exports = isPositiveDominant;
