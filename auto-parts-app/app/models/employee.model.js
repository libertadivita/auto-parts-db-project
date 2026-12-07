module.exports = (sequelize, Sequelize) => {
  const Employee = sequelize.define("employee", {
    fullName: { type: Sequelize.STRING, allowNull: false },
    position: { type: Sequelize.STRING, allowNull: false },
    phone: { type: Sequelize.STRING }
  });
  return Employee;
};