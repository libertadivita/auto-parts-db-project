const db = require("../models");
const Category = db.category;
const Op = db.Sequelize.Op;
const { QueryTypes } = require('sequelize');

// 1. Создать новую категорию
exports.create = (req, res) => {
  // Валидация 
  if (!req.body.name) {
    res.status(400).send({
      message: "Название категории не может быть пустым!"
    });
    return;
  }

  // Создание объекта
  const category = {
    name: req.body.name,
    description: req.body.description,
    parentId: req.body.parentId
  };

  // Сохранение в БД
  Category.create(category)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Произошла ошибка при создании категории."
      });
    });
};

// 2. Получить все категории 
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Category.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Ошибка при получении списка категорий."
      });
    });
};

// 3. Получить одну категорию по ID
exports.findOne = (req, res) => {
  const id = req.params.id;

  Category.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Не удалось найти категорию с id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Ошибка при получении категории с id=" + id
      });
    });
};

// 4. Обновить категорию по ID
exports.update = (req, res) => {
  const id = req.params.id;

  Category.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Категория успешно обновлена." });
      } else {
        res.send({
          message: `Не удалось обновить категорию с id=${id}. Возможно, категория не найдена или тело запроса пустое.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Ошибка при обновлении категории с id=" + id
      });
    });
};

// 5. Удалить категорию по ID
exports.delete = (req, res) => {
  const id = req.params.id;

  Category.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Категория успешно удалена!" });
      } else {
        res.send({
          message: `Не удалось удалить категорию с id=${id}. Возможно, она не найдена.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Ошибка при удалении категории с id=" + id
      });
    });
};

// 6. Удалить все категории
exports.deleteAll = (req, res) => {
  Category.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `Успешно удалено ${nums} категорий.` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Ошибка при удалении всех категорий."
      });
    });
};


// Получить список категорий с количеством запчастей в каждой
exports.getCategoriesWithPartCount = (req, res) => {
  db.sequelize.query(
    `SELECT c.name, COUNT(p.id) as parts_count 
     FROM categories c 
     LEFT JOIN parts p ON c.id = p.category_id 
     GROUP BY c.id, c.name`,
    { type: QueryTypes.SELECT }
  ).then(result => res.send(result))
   .catch(err => res.status(500).send({ message: err.message }));
};