module.exports = app => {
  const priceLists = require("../controllers/priceList.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     PriceList:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         date:
   *           type: string
   *           format: date
   *           example: "2026-12-11"
   *         status:
   *           type: string
   *           example: "Активен"
   *       required:
   *         - date
   *         - status
   */
  /**
   * @swagger
   * /api/pricelists:
   *   post:
   *     summary: Создать список цен
   *     tags: [PriceLists]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PriceList'
   *     responses:
   *       201:
   *         description: Список цен создан
   */
  router.post("/", priceLists.create);

  /**
   * @swagger
   * /api/pricelists:
   *   get:
   *     summary: Получить все списки цен
   *     tags: [PriceLists]
   *     responses:
   *       200:
   *         description: Массив списков цен
   */
  router.get("/", priceLists.findAll);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   get:
   *     summary: Получить список цен по id
   *     tags: [PriceLists]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект списка цен
   */
  router.get("/:id", priceLists.findOne);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   put:
   *     summary: Обновить список цен по id
   *     tags: [PriceLists]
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
   *             $ref: '#/components/schemas/PriceList'
   *     responses:
   *       200:
   *         description: Список цен обновлён
   */
  router.put("/:id", priceLists.update);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   delete:
   *     summary: Удалить список цен по id
   *     tags: [PriceLists]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Список цен удалён
   */
  router.delete("/:id", priceLists.delete);

  /**
   * @swagger
   * /api/pricelists:
   *   delete:
   *     summary: Удалить все списки цен
   *     tags: [PriceLists]
   *     responses:
   *       200:
   *         description: Все списки цен удалены
   */
  router.delete("/", priceLists.deleteAll);

  app.use('/api/pricelists', router);
};
