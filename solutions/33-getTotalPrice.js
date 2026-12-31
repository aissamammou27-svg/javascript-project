function getTotalPrice(groceries) {
  const cents = groceries.reduce((sum, { quantity, price }) =>
    sum + quantity * Math.round(price * 100), 0);
  return cents / 100;
}

module.exports = getTotalPrice;
