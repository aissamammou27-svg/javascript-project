function isEqual(arr) {
  function digitSum(number) {
    let total = 0;
    for (const digit of String(Math.abs(number))) {
      total += Number(digit);
    }
    return total;
  }

  return digitSum(arr[0]) === digitSum(arr[1]);
}

module.exports = isEqual;
