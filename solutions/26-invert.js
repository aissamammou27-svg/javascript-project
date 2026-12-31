function invert(arr) {
  return arr.map(row => row.map(pixel =>
    pixel.map(value => 255 - Math.max(0, Math.min(255, value)))
  ));
}

module.exports = invert;
