module.exports = (sequelize, Sequelize) => {
  const SaleItem = sequelize.define("saleItem", {
    quantity: { type: Sequelize.INTEGER, allowNull: false },
    salePrice: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
    itemDiscount: { type: Sequelize.DECIMAL(10, 2) }
  });
  return SaleItem;
};