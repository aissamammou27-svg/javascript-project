function getFrequencies(arr) {
  const counts = new Map();
  for (const item of arr) counts.set(item, (counts.get(item) || 0) + 1);
  return Object.fromEntries(counts);
}

module.exports = getFrequencies;
