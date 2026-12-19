module.exports = app => {
  const employees = require("../controllers/employee.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Employee:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         fullName:
   *           type: string
   *           example: "Петров Пётр Петрович"
   *         position:
   *           type: string
   *           example: "Продавец"
   *         phone:
   *           type: string
   *           nullable: true
   *           example: "+7-900-111-11-11"
   *       required:
   *         - fullName
   *         - position
   */

  /**
   * @swagger
   * /api/employees:
   *   post:
   *     summary: Создать сотрудника
   *     tags: [Employees]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Employee'
   *     responses:
   *       201:
   *         description: Сотрудник создан
   */
  router.post("/", employees.create);

  /**
   * @swagger
   * /api/employees:
   *   get:
   *     summary: Получить всех сотрудников
   *     tags: [Employees]
   *     responses:
   *       200:
   *         description: Массив сотрудников
   */
  router.get("/", employees.findAll);

  /**
   * @swagger
   * /api/employees/{id}/sales-stats:
   *   get:
   *     summary: Статистика продаж сотрудника
   *     tags: [Employees]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект { total_revenue, sales_count }
   */
  router.get("/:id/sales-stats", employees.getTotalSalesByEmployee);

  /**
   * @swagger
   * /api/employees/{id}:
   *   get:
   *     summary: Получить сотрудника по id
   *     tags: [Employees]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект сотрудника
   */
  router.get("/:id", employees.findOne);

  /**
   * @swagger
   * /api/employees/{id}:
   *   put:
   *     summary: Обновить сотрудника по id
   *     tags: [Employees]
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
   *             $ref: '#/components/schemas/Employee'
   *     responses:
   *       200:
   *         description: Сотрудник обновлён
   */
  router.put("/:id", employees.update);

  /**
   * @swagger
   * /api/employees/{id}:
   *   delete:
   *     summary: Удалить сотрудника по id
   *     tags: [Employees]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Сотрудник удалён
   */
  router.delete("/:id", employees.delete);

  /**
   * @swagger
   * /api/employees:
   *   delete:
   *     summary: Удалить всех сотрудников
   *     tags: [Employees]
   *     responses:
   *       200:
   *         description: Все сотрудники удалены
   */
  router.delete("/", employees.deleteAll);

  app.use('/api/employees', router);
};