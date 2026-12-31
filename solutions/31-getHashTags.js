function getHashTags(str) {
  const words = str.toLowerCase().match(/[a-z0-9]+/g) || [];
  return words.sort((a, b) => b.length - a.length)
    .slice(0, 3)
    .map(word => '#' + word);
}

module.exports = getHashTags;
