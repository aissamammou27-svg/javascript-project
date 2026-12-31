function isMatch(s, p) {
  // prev[j] tracks whether the string so far matches the first j pattern characters.
  let prev = Array(p.length + 1).fill(false);
  prev[0] = true;
  for (let j = 2; j <= p.length; j++) {
    if (p[j - 1] === '*') prev[j] = prev[j - 2];
  }
  for (const char of s) {
    const row = [false];
    const matches = token => token === '.' || token === char;
    for (let j = 1; j <= p.length; j++) {
      if (p[j - 1] === '*') {
        row[j] = j >= 2 && (row[j - 2] || (matches(p[j - 2]) && prev[j]));
      } else {
        row[j] = matches(p[j - 1]) && prev[j - 1];
      }
    }
    prev = row;
  }
  return prev[p.length];
}

module.exports = isMatch;
