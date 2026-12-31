function isSet(cards) {
  return Object.keys(cards[0]).every(key =>
    new Set(cards.map(card => card[key])).size !== 2
  );
}

module.exports = isSet;
