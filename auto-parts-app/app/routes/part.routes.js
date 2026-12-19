module.exports = app => {
  const parts = require("../controllers/part.controller.js");
  var router = require("express").Router();

   /**
   * @swagger
   * components:
   *   schemas:
   *     Part:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         name:
   *           type: string
   *           example: "Масляный фильтр Bosch"
   *         article:
   *           type: string
   *           example: "F-026-407-098"
   *         manufacturer:
   *           type: string
   *           example: "Bosch"
   *         description:
   *           type: string
   *           nullable: true
   *           example: "Масляный фильтр для легковых автомобилей"
   *         categoryId:
   *           type: integer
   *           nullable: true
   *           example: 2
   *       required:
   *         - name
   *         - article
   *         - manufacturer
   */

  /**
   * @swagger
   * /api/parts:
   *   post:
   *     summary: Создать запчасть
   *     tags: [Parts]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Part'
   *     responses:
   *       201:
   *         description: Запчасть создана
   */
  router.post("/", parts.create);

  /**
   * @swagger
   * /api/parts:
   *   get:
   *     summary: Получить список всех запчастей
   *     tags: [Parts]
   *     responses:
   *       200:
   *         description: Массив запчастей
   */
  router.get("/", parts.findAll);

  /**
   * @swagger
   * /api/parts/top:
   *   get:
   *     summary: Топ-5 самых продаваемых запчастей
   *     tags: [Parts]
   *     responses:
   *       200:
   *         description: Массив { name, total_sold }
   */
  router.get("/top", parts.getTopParts);

  /**
   * @swagger
   * /api/parts/{id}/categoryname:
   *   get:
   *     summary: Название категории по id запчасти
   *     tags: [Parts]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: "{ name: 'Фильтры' }"
   */
  router.get("/:id/categoryname", parts.getCategoryName);

  /**
   * @swagger
   * /api/parts/{id}/category:
   *   get:
   *     summary: Вся запись категории по id запчасти
   *     tags: [Parts]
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
  router.get("/:id/category", parts.getCategory);

  /**
   * @swagger
   * /api/parts/{id}/categorysafe:
   *   get:
   *     summary: Безопасно получить категорию по id запчасти
   *     tags: [Parts]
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
  router.get("/:id/categorysafe", parts.getCategorySafe);

  /**
   * @swagger
   * /api/parts/{id}:
   *   get:
   *     summary: Получить запчасть по id
   *     tags: [Parts]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект запчасти
   */
  router.get("/:id", parts.findOne);

  /**
   * @swagger
   * /api/parts/{id}:
   *   put:
   *     summary: Обновить запчасть по id
   *     tags: [Parts]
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
   *             $ref: '#/components/schemas/Part'
   *     responses:
   *       200:
   *         description: Запчасть обновлена
   */
  router.put("/:id", parts.update);

  /**
   * @swagger
   * /api/parts/{id}:
   *   delete:
   *     summary: Удалить запчасть по id
   *     tags: [Parts]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Запчасть удалена
   */
  router.delete("/:id", parts.delete);

  /**
   * @swagger
   * /api/parts:
   *   delete:
   *     summary: Удалить все запчасти
   *     tags: [Parts]
   *     responses:
   *       200:
   *         description: Все запчасти удалены
   */
  router.delete("/", parts.deleteAll);

  app.use('/api/parts', router);
};
