module.exports = (sequelize, Sequelize) => {
  const Part = sequelize.define("part", {
    name: { type: Sequelize.STRING, allowNull: false },
    article: { type: Sequelize.STRING, allowNull: false },
    manufacturer: { type: Sequelize.STRING, allowNull: false },
    description: { type: Sequelize.STRING },
    categoryId: { type: Sequelize.INTEGER }
  });
  return Part;
};