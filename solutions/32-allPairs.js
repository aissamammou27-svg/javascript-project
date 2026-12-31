function allPairs(arr, target) {
  const sorted = [...arr].sort((a, b) => a - b);
  const pairs = [];
  let left = 0;
  let right = sorted.length - 1;
  while (left < right) {
    const sum = sorted[left] + sorted[right];
    if (sum < target) left++;
    else if (sum > target) right--;
    else pairs.push([sorted[left++], sorted[right--]]);
  }
  return pairs;
}

module.exports = allPairs;
