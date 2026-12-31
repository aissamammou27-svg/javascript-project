function getNotesDistribution(students) {
  const counts = {};
  for (const { notes } of students) {
    for (const note of notes) {
      if (Number.isInteger(note) && note >= 1 && note <= 5) {
        counts[note] = (counts[note] || 0) + 1;
      }
    }
  }
  return counts;
}

module.exports = getNotesDistribution;
