module.exports = app => {
  const saleItems = require("../controllers/saleItem.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     SaleItem:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         quantity:
   *           type: integer
   *           example: 2
   *         salePrice:
   *           type: number
   *           example: 799.99
   *         itemDiscount:
   *           type: number
   *           nullable: true
   *           example: 0
   *         saleId:
   *           type: integer
   *           nullable: true
   *           example: 1
   *         partId:
   *           type: integer
   *           nullable: true
   *           example: 2
   *       required:
   *         - quantity
   *         - salePrice
   */

  /**
   * @swagger
   * /api/saleitems:
   *   post:
   *     summary: Создать позицию продажи
   *     tags: [SaleItems]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/SaleItem'
   *     responses:
   *       201:
   *         description: Позиция создана
   */
  router.post("/", saleItems.create);

  /**
   * @swagger
   * /api/saleitems:
   *   get:
   *     summary: Получить все позиции продаж
   *     tags: [SaleItems]
   *     responses:
   *       200:
   *         description: Массив позиций
   */
  router.get("/", saleItems.findAll);

  /**
   * @swagger
   * /api/saleitems/{id}:
   *   get:
   *     summary: Получить позицию продажи по id
   *     tags: [SaleItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект позиции
   */
  router.get("/:id", saleItems.findOne);

  /**
   * @swagger
   * /api/saleitems/{id}:
   *   put:
   *     summary: Обновить позицию продажи по id
   *     tags: [SaleItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/SaleItem'
   *     responses:
   *       200:
   *         description: Позиция обновлена
   */
  router.put("/:id", saleItems.update);

  /**
   * @swagger
   * /api/saleitems/{id}:
   *   delete:
   *     summary: Удалить позицию продажи по id
   *     tags: [SaleItems]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Позиция удалена
   */
  router.delete("/:id", saleItems.delete);

  /**
   * @swagger
   * /api/saleitems:
   *   delete:
   *     summary: Удалить все позиции продаж
   *     tags: [SaleItems]
   *     responses:
   *       200:
   *         description: Все позиции удалены
   */
  router.delete("/", saleItems.deleteAll);

  app.use('/api/saleitems', router);
};