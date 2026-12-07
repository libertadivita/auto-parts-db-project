module.exports = (sequelize, Sequelize) => {
  const Category = sequelize.define("category", {
    name: { type: Sequelize.STRING, allowNull: false },
    description: { type: Sequelize.STRING },
    // Внешний ключ для самосвязи добавим через ассоциации ниже
  });
  return Category;
};