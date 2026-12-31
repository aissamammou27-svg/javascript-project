function oddishOrEvenish(num) {
  let sum = 0;
  for (const digit of String(Math.abs(num))) sum += Number(digit);
  return sum % 2 === 0 ? 'Evenish' : 'Oddish';
}

module.exports = oddishOrEvenish;
