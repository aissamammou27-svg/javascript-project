function zeroesToEnd(a) {
  let write = 0;
  for (const value of a) {
    if (value !== 0) a[write++] = value;
  }
  return a.fill(0, write);
}

module.exports = zeroesToEnd;
