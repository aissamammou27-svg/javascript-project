function doesTriangleFit(brick, hole) {
  // Compare areas as in the challenge, using Heron's formula.
  function areaSquared(sides) {
    const s = sides.reduce((a, b) => a + b, 0) / 2;
    if (sides.some(side => side <= 0 || side >= s)) return 0;
    return sides.reduce((area, side) => area * (s - side), s);
  }
  const size = areaSquared(brick);
  return size > 0 && size <= areaSquared(hole);
}

module.exports = doesTriangleFit;
