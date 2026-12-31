function ungroupStudents(students) {
  const result = [];
  for (const { teacher, data } of students) {
    for (const student of data) result.push({ teacher, ...student });
  }
  return result;
}

module.exports = ungroupStudents;
