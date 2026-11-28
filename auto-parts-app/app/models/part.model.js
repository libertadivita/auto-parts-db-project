module.exports = (sequelize, Sequelize) => {
  const Part = sequelize.define("part", {
    name: {
      type: Sequelize.STRING
    },
    article: {
      type: Sequelize.STRING
    }
  });
  return Part;
};