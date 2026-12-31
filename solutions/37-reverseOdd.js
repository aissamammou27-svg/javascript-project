function reverseOdd(str) {
  return str.split(' ').map(word =>
    word.length % 2 ? [...word].reverse().join('') : word
  ).join(' ');
}

module.exports = reverseOdd;
