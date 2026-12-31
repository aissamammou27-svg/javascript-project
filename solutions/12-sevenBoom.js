function sevenBoom(arr) {
  const containsSeven = arr.some(number => String(number).includes("7"));
  return containsSeven ? "Boom!" : "there is no 7 in the array";
}

module.exports = sevenBoom;
