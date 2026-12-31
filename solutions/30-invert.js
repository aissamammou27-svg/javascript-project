function invert(s) {
  return [...s].reverse().map(char =>
    char === char.toLowerCase() ? char.toUpperCase() : char.toLowerCase()
  ).join('');
}

module.exports = invert;
