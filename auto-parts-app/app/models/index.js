const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// 1. Импорт моделей
db.category = require("./category.model.js")(sequelize, Sequelize);
db.part = require("./part.model.js")(sequelize, Sequelize);
db.priceList = require("./priceList.model.js")(sequelize, Sequelize);
db.sale = require("./sale.model.js")(sequelize, Sequelize);
db.saleItem = require("./saleItem.model.js")(sequelize, Sequelize);
db.customer = require("./customer.model.js")(sequelize, Sequelize);
db.employee = require("./employee.model.js")(sequelize, Sequelize);
db.priceItem = require("./priceItem.model.js")(sequelize, Sequelize);

// 2. Определение связей (Ассоциации)

// E1 (Самосвязь): Категория имеет много подкатегорий
db.category.hasMany(db.category, { as: "subCategories", foreignKey: "parentId" });
db.category.belongsTo(db.category, { as: "parentCategory", foreignKey: "parentId" });

// E1 -> E2: Категория имеет много запчастей
db.category.hasMany(db.part, { foreignKey: "categoryId" });
db.part.belongsTo(db.category, { foreignKey: "categoryId" });

// E2 <-> E3 через E8 (Запчасть в списке цен)
db.part.hasMany(db.priceItem, { foreignKey: "partId" });
db.priceItem.belongsTo(db.part, { foreignKey: "partId" });

db.priceList.hasMany(db.priceItem, { foreignKey: "priceListId" });
db.priceItem.belongsTo(db.priceList, { foreignKey: "priceListId" });

// E3 -> E4: Список цен используется в продажах
db.priceList.hasMany(db.sale, { foreignKey: "priceListId" });
db.sale.belongsTo(db.priceList, { foreignKey: "priceListId" });

// E4 -> E5: Продажа содержит позиции
db.sale.hasMany(db.saleItem, { foreignKey: "saleId" });
db.saleItem.belongsTo(db.sale, { foreignKey: "saleId" });

// E2 <-> E5: Позиция ссылается на запчасть
db.part.hasMany(db.saleItem, { foreignKey: "partId" });
db.saleItem.belongsTo(db.part, { foreignKey: "partId" });

// E6 -> E4: Покупатель оформляет продажу
db.customer.hasMany(db.sale, { foreignKey: "customerId" });
db.sale.belongsTo(db.customer, { foreignKey: "customerId" });

// E7 -> E4: Сотрудник оформляет продажу
db.employee.hasMany(db.sale, { foreignKey: "employeeId" });
db.sale.belongsTo(db.employee, { foreignKey: "employeeId" });

module.exports = db;