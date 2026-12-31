function getDays(date1, date2) {
  const day = date => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return (day(date2) - day(date1)) / 86400000;
}

module.exports = getDays;
