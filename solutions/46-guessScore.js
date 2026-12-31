function guessScore(code, guess) {
  let black = 0, white = 0;
  const remaining = {};
  for (let i = 0; i < code.length; i++) {
    if (code[i] === guess[i]) black++;
    else remaining[code[i]] = (remaining[code[i]] || 0) + 1;
  }
  for (let i = 0; i < guess.length; i++) {
    if (code[i] !== guess[i] && remaining[guess[i]] > 0) {
      remaining[guess[i]]--;
      white++;
    }
  }
  return { black, white };
}

module.exports = guessScore;
