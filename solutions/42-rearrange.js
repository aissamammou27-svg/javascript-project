function rearrange(sentence) {
  const words = [];
  for (const word of sentence.split(' ')) {
    const position = word.match(/[1-9]/);
    if (position) words[Number(position[0]) - 1] = word.replace(/[1-9]/, '');
  }
  return words.join(' ');
}

module.exports = rearrange;
