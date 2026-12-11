module.exports = (sequelize, Sequelize) => {
  const Sale = sequelize.define("sale", {
    saleDate: { type: Sequelize.DATEONLY, allowNull: false },
    extractTime: { type: Sequelize.TIME, allowNull: false },
    paymentTime: { type: Sequelize.TIME },
    issueTime: { type: Sequelize.TIME },
    totalSum: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
    totalDiscount: { type: Sequelize.DECIMAL(10, 2) },
    priceListId: { type: Sequelize.INTEGER },
    customerId: { type: Sequelize.INTEGER },
    employeeId: { type: Sequelize.INTEGER }
  });
  return Sale;
};