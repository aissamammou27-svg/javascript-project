function trackRobot(...steps) {
  let x = 0, y = 0;
  for (let i = 0; i < steps.length; i += 4) {
    y += steps[i] - (steps[i + 2] || 0);
    x += (steps[i + 1] || 0) - (steps[i + 3] || 0);
  }
  return [x, y];
}

module.exports = trackRobot;
