module.exports = (sequelize, Sequelize) => {
  const Customer = sequelize.define("customer", {
    fullName: { type: Sequelize.STRING, allowNull: false },
    phone: { type: Sequelize.STRING },
    email: { type: Sequelize.STRING }
  });
  return Customer;
};