const db = require("../models");
const Sale = db.sale;
const Op = db.Sequelize.Op;
const { QueryTypes } = require('sequelize');

exports.create = (req, res) => {
  Sale.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
  Sale.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.findOne = (req, res) => {
  Sale.findByPk(req.params.id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Не найдено с id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
  Sale.update(req.body, { where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Успешно обновлено." });
      else res.send({ message: `Не удалось обновить id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.delete = (req, res) => {
  Sale.destroy({ where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Успешно удалено!" });
      else res.send({ message: `Не найдено id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Sale.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `Удалено ${nums} записей.` }))
    .catch(err => res.status(500).send({ message: err.message }));
};


// Получить общую выручку за конкретную дату
exports.getRevenueByDate = (req, res) => {
  const date = req.query.date; // передаем ?date=2023-11-15
  db.sequelize.query(
    `SELECT SUM(total_sum) as revenue 
     FROM sales 
     WHERE sale_date = :saleDate AND payment_time IS NOT NULL`,
    { replacements: { saleDate: date }, type: QueryTypes.SELECT }
  ).then(result => res.send(result[0]))
   .catch(err => res.status(500).send({ message: err.message }));
};