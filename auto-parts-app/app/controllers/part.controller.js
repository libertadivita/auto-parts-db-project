const db = require("../models");
const Part = db.part;
const Op = db.Sequelize.Op;
const { QueryTypes } = require('sequelize');

exports.create = (req, res) => {
  Part.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;
  Part.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.findOne = (req, res) => {
  Part.findByPk(req.params.id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Не найдено с id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
  Part.update(req.body, { where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Успешно обновлено." });
      else res.send({ message: `Не удалось обновить id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.delete = (req, res) => {
  Part.destroy({ where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Успешно удалено!" });
      else res.send({ message: `Не найдено id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Part.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `Удалено ${nums} записей.` }))
    .catch(err => res.status(500).send({ message: err.message }));
};


// Получить только название категории для указанной запчасти
exports.getCategoryName = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT c.name FROM categories c JOIN parts p ON c.id = p.category_id WHERE p.id = ${id}`,
    { type: QueryTypes.SELECT }
  )
  .then(result => {
    if (result.length > 0) res.send(result[0]); 
    else res.status(404).send({ message: "Не найдено" });
  })
  .catch(err => res.status(500).send({ message: err.message }));
};

// Получить полную информацию о категории для указанной запчасти
exports.getCategory = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT c.* FROM categories c JOIN parts p ON c.id = p.category_id WHERE p.id = ${id}`,
    { 
      model: db.category, 
      mapToModel: true,
      type: QueryTypes.SELECT 
    }
  )
  .then(result => {
    if (result.length > 0) res.send(result[0]);
    else res.status(404).send({ message: "Не найдено" });
  })
  .catch(err => res.status(500).send({ message: err.message }));
};

// Получить полную информацию о категории (безопасный параметризованный запрос)
exports.getCategorySafe = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT c.* FROM categories c JOIN parts p ON c.id = p.category_id WHERE p.id = :partId`,
    { 
      model: db.category, 
      mapToModel: true,
      replacements: { partId: id }, 
      type: QueryTypes.SELECT 
    }
  )
  .then(result => {
    if (result.length > 0) res.send(result[0]);
    else res.status(404).send({ message: "Не найдено" });
  })
  .catch(err => res.status(500).send({ message: err.message }));
};


// Получить топ-5 самых продаваемых запчастей
exports.getTopParts = (req, res) => {
  db.sequelize.query(
    `SELECT p.name, SUM(si.quantity) as total_sold 
     FROM parts p 
     JOIN sale_items si ON p.id = si.part_id 
     GROUP BY p.id, p.name 
     ORDER BY total_sold DESC 
     LIMIT 5`,
    { type: QueryTypes.SELECT }
  ).then(result => res.send(result))
   .catch(err => res.status(500).send({ message: err.message }));
};