module.exports = app => {
  const priceItems = require("../controllers/priceItem.controller.js");
  var router = require("express").Router();

 /**
   * @swagger
   * components:
   *   schemas:
   *     PriceItem:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         price:
   *           type: number
   *           example: 799.99
   *         priceListId:
   *           type: integer
   *           nullable: true
   *           example: 1
   *         partId:
   *           type: integer
   *           nullable: true
   *           example: 2
   *       required:
   *         - price
   */


  /**
   * @swagger
   * /api/priceitems:
   *   post:
   *     summary: Создать позицию прайс-листа
   *     tags: [PriceItems]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PriceItem'
   *     responses:
   *       201:
   *         description: Позиция создана
   */
  router.post("/", priceItems.create);

  /**
   * @swagger
   * /api/priceitems:
   *   get:
   *     summary: Получить все позиции прайс-листов
   *     tags: [PriceItems]
   *     responses:
   *       200:
   *         description: Массив позиций
   */
  router.get("/", priceItems.findAll);

  /**
   * @swagger
   * /api/priceitems/{id}:
   *   get:
   *     summary: Получить позицию прайс-листа по id
   *     tags: [PriceItems]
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
  router.get("/:id", priceItems.findOne);

  /**
   * @swagger
   * /api/priceitems/{id}:
   *   put:
   *     summary: Обновить позицию прайс-листа по id
   *     tags: [PriceItems]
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
   *             $ref: '#/components/schemas/PriceItem'
   *     responses:
   *       200:
   *         description: Позиция обновлена
   */
  router.put("/:id", priceItems.update);

  /**
   * @swagger
   * /api/priceitems/{id}:
   *   delete:
   *     summary: Удалить позицию прайс-листа по id
   *     tags: [PriceItems]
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
  router.delete("/:id", priceItems.delete);

  /**
   * @swagger
   * /api/priceitems:
   *   delete:
   *     summary: Удалить все позиции прайс-листов
   *     tags: [PriceItems]
   *     responses:
   *       200:
   *         description: Все позиции удалены
   */
  router.delete("/", priceItems.deleteAll);

  app.use('/api/priceitems', router);
};