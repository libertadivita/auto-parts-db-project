module.exports = (db) => {
    // 1. Самосвязь Категорий (родительская -> дочерняя)
    db.category.belongsTo(db.category, { foreignKey: 'parentId', as: 'parentCategory' });

    // 2. Категория -> Запчасть
    db.part.belongsTo(db.category, { foreignKey: 'categoryId' });

    // 3. Запчасть в списке цен -> Список цен
    db.priceItem.belongsTo(db.priceList, { foreignKey: 'priceListId' });

    // 4. Запчасть в списке цен -> Запчасть
    db.priceItem.belongsTo(db.part, { foreignKey: 'partId' });

    // 5. Продажа -> Список цен
    db.sale.belongsTo(db.priceList, { foreignKey: 'priceListId' });

    // 6. Позиция продажи -> Продажа
    db.saleItem.belongsTo(db.sale, { foreignKey: 'saleId' });

    // 7. Позиция продажи -> Запчасть
    db.saleItem.belongsTo(db.part, { foreignKey: 'partId' });

    // 8. Продажа -> Покупатель
    db.sale.belongsTo(db.customer, { foreignKey: 'customerId' });

    // 9. Продажа -> Сотрудник
    db.sale.belongsTo(db.employee, { foreignKey: 'employeeId' });
};