function numInStr(arr) {
  return arr.filter(text => [...text].some(char => char >= '0' && char <= '9'));
}

module.exports = numInStr;
