module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("priceList", {
    date: { type: Sequelize.DATEONLY, allowNull: false },
    status: { type: Sequelize.STRING, allowNull: false } // Активен / Архив
  });
  return PriceList;
};