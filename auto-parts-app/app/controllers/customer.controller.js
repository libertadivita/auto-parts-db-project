const db = require("../models");
const Customer = db.customer;
const Op = db.Sequelize.Op;
const { QueryTypes } = require('sequelize');

exports.create = (req, res) => {
  Customer.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
  Customer.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.findOne = (req, res) => {
  Customer.findByPk(req.params.id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Не найдено с id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
  Customer.update(req.body, { where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Успешно обновлено." });
      else res.send({ message: `Не удалось обновить id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.delete = (req, res) => {
  Customer.destroy({ where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Успешно удалено!" });
      else res.send({ message: `Не найдено id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Customer.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `Удалено ${nums} записей.` }))
    .catch(err => res.status(500).send({ message: err.message }));
};


// Получить список запчастей, купленных конкретным покупателем
exports.getPartsByCustomer = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT DISTINCT p.name, p.article 
     FROM parts p 
     JOIN sale_items si ON p.id = si.part_id 
     JOIN sales s ON s.id = si.sale_id 
     WHERE s.customer_id = :custId`,
    { replacements: { custId: id }, type: QueryTypes.SELECT }
  ).then(result => res.send(result))
   .catch(err => res.status(500).send({ message: err.message }));
};