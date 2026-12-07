module.exports = (sequelize, Sequelize) => {
  const PriceItem = sequelize.define("priceItem", {
    price: { type: Sequelize.DECIMAL(10, 2), allowNull: false }
  });
  return PriceItem;
};