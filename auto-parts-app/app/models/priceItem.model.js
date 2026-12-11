module.exports = (sequelize, Sequelize) => {
  const PriceItem = sequelize.define("priceItem", {
    price: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
    priceListId: { type: Sequelize.INTEGER },
    partId: { type: Sequelize.INTEGER }
  });
  return PriceItem;
};