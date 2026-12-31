function num_of_digits(num) {
  let value = Math.abs(num);
  let digits = 1;
  while (value >= 10) {
    value = Math.floor(value / 10);
    digits++;
  }
  return digits;
}

module.exports = num_of_digits;
