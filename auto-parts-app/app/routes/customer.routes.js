module.exports = app => {
  const customers = require("../controllers/customer.controller.js");
  var router = require("express").Router();

   /**
   * @swagger
   * components:
   *   schemas:
   *     Customer:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         fullName:
   *           type: string
   *           example: "Иванов Иван Иванович"
   *         phone:
   *           type: string
   *           nullable: true
   *           example: "+7-900-000-00-00"
   *         email:
   *           type: string
   *           nullable: true
   *           example: "ivanov@example.com"
   *       required:
   *         - fullName
   */

  /**
   * @swagger
   * /api/customers:
   *   post:
   *     summary: Создать покупателя
   *     tags: [Customers]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       201:
   *         description: Покупатель создан
   */
  router.post("/", customers.create);

  /**
   * @swagger
   * /api/customers:
   *   get:
   *     summary: Получить всех покупателей
   *     tags: [Customers]
   *     responses:
   *       200:
   *         description: Массив покупателей
   */
  router.get("/", customers.findAll);

  /**
   * @swagger
   * /api/customers/{id}/parts:
   *   get:
   *     summary: Запчасти, купленные покупателем
   *     tags: [Customers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Массив { name, article }
   */
  router.get("/:id/parts", customers.getPartsByCustomer);

  /**
   * @swagger
   * /api/customers/{id}:
   *   get:
   *     summary: Получить покупателя по id
   *     tags: [Customers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект покупателя
   */
  router.get("/:id", customers.findOne);

  /**
   * @swagger
   * /api/customers/{id}:
   *   put:
   *     summary: Обновить покупателя по id
   *     tags: [Customers]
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
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       200:
   *         description: Покупатель обновлён
   */
  router.put("/:id", customers.update);

  /**
   * @swagger
   * /api/customers/{id}:
   *   delete:
   *     summary: Удалить покупателя по id
   *     tags: [Customers]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Покупатель удалён
   */
  router.delete("/:id", customers.delete);

  /**
   * @swagger
   * /api/customers:
   *   delete:
   *     summary: Удалить всех покупателей
   *     tags: [Customers]
   *     responses:
   *       200:
   *         description: Все покупатели удалены
   */
  router.delete("/", customers.deleteAll);

  app.use('/api/customers', router);
};
