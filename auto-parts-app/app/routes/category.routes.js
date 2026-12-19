module.exports = app => {
  const categories = require("../controllers/category.controller.js");
  var router = require("express").Router();

   /**
   * @swagger
   * components:
   *   schemas:
   *     Category:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         name:
   *           type: string
   *           example: "Тормозная система"
   *         description:
   *           type: string
   *           nullable: true
   *           example: "Колодки, диски, суппорты"
   *         parentId:
   *           type: integer
   *           nullable: true
   *           example: null
   *       required:
   *         - name
   */

  /**
   * @swagger
   * /api/categories:
   *   post:
   *     summary: Создать категорию
   *     tags: [Categories]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Category'
   *     responses:
   *       201:
   *         description: Категория создана
   */
  router.post("/", categories.create);

  /**
   * @swagger
   * /api/categories:
   *   get:
   *     summary: Получить список всех категорий
   *     tags: [Categories]
   *     responses:
   *       200:
   *         description: Массив категорий
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Category'
   */
  router.get("/", categories.findAll);

  /**
   * @swagger
   * /api/categories/stats:
   *   get:
   *     summary: Список категорий с количеством запчастей
   *     tags: [Categories]
   *     responses:
   *       200:
   *         description: Массив { name, parts_count }
   */
  router.get("/stats", categories.getCategoriesWithPartCount);

  /**
   * @swagger
   * /api/categories/{id}:
   *   get:
   *     summary: Получить категорию по id
   *     tags: [Categories]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект категории
   */
  router.get("/:id", categories.findOne);

  /**
   * @swagger
   * /api/categories/{id}:
   *   put:
   *     summary: Обновить категорию по id
   *     tags: [Categories]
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
   *             $ref: '#/components/schemas/Category'
   *     responses:
   *       200:
   *         description: Категория обновлена
   */
  router.put("/:id", categories.update);

  /**
   * @swagger
   * /api/categories/{id}:
   *   delete:
   *     summary: Удалить категорию по id
   *     tags: [Categories]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Категория удалена
   */
  router.delete("/:id", categories.delete);

  /**
   * @swagger
   * /api/categories:
   *   delete:
   *     summary: Удалить все категории
   *     tags: [Categories]
   *     responses:
   *       200:
   *         description: Все категории удалены
   */
  router.delete("/", categories.deleteAll);

  app.use('/api/categories', router);
};
