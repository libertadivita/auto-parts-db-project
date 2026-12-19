module.exports = app => {
  const sales = require("../controllers/sale.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Sale:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         saleDate:
   *           type: string
   *           format: date
   *           example: "2026-12-11"
   *         extractTime:
   *           type: string
   *           example: "10:15:00"
   *         paymentTime:
   *           type: string
   *           nullable: true
   *           example: "10:45:00"
   *         issueTime:
   *           type: string
   *           nullable: true
   *           example: "11:00:00"
   *         totalSum:
   *           type: number
   *           example: 1599.98
   *         totalDiscount:
   *           type: number
   *           nullable: true
   *           example: 0
   *         priceListId:
   *           type: integer
   *           nullable: true
   *           example: 1
   *         customerId:
   *           type: integer
   *           nullable: true
   *           example: 3
   *         employeeId:
   *           type: integer
   *           nullable: true
   *           example: 2
   *       required:
   *         - saleDate
   *         - extractTime
   *         - totalSum
   */


  /**
   * @swagger
   * /api/sales:
   *   post:
   *     summary: Создать продажу
   *     tags: [Sales]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Sale'
   *     responses:
   *       201:
   *         description: Продажа создана
   */
  router.post("/", sales.create);

  /**
   * @swagger
   * /api/sales:
   *   get:
   *     summary: Получить все продажи
   *     tags: [Sales]
   *     responses:
   *       200:
   *         description: Массив продаж
   */
  router.get("/", sales.findAll);

  /**
   * @swagger
   * /api/sales/revenue:
   *   get:
   *     summary: Выручка за конкретную дату
   *     tags: [Sales]
   *     parameters:
   *       - in: query
   *         name: date
   *         required: true
   *         schema:
   *           type: string
   *           format: date
   *           example: "2026-12-11"
   *     responses:
   *       200:
   *         description: "{ revenue: 12345.67 }"
   */
  router.get("/revenue", sales.getRevenueByDate);

  /**
   * @swagger
   * /api/sales/{id}:
   *   get:
   *     summary: Получить продажу по id
   *     tags: [Sales]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект продажи
   */
  router.get("/:id", sales.findOne);

  /**
   * @swagger
   * /api/sales/{id}:
   *   put:
   *     summary: Обновить продажу по id
   *     tags: [Sales]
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
   *             $ref: '#/components/schemas/Sale'
   *     responses:
   *       200:
   *         description: Продажа обновлена
   */
  router.put("/:id", sales.update);

  /**
   * @swagger
   * /api/sales/{id}:
   *   delete:
   *     summary: Удалить продажу по id
   *     tags: [Sales]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Продажа удалена
   */
  router.delete("/:id", sales.delete);

  /**
   * @swagger
   * /api/sales:
   *   delete:
   *     summary: Удалить все продажи
   *     tags: [Sales]
   *     responses:
   *       200:
   *         description: Все продажи удалены
   */
  router.delete("/", sales.deleteAll);

  app.use('/api/sales', router);
};