const db = require("../models");
const SaleItem = db.saleItem;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  SaleItem.create(req.body)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
  SaleItem.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.findOne = (req, res) => {
  SaleItem.findByPk(req.params.id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Не найдено с id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
  SaleItem.update(req.body, { where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Успешно обновлено." });
      else res.send({ message: `Не удалось обновить id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.delete = (req, res) => {
  SaleItem.destroy({ where: { id: req.params.id } })
    .then(num => {
      if (num == 1) res.send({ message: "Успешно удалено!" });
      else res.send({ message: `Не найдено id=${req.params.id}` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  SaleItem.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `Удалено ${nums} записей.` }))
    .catch(err => res.status(500).send({ message: err.message }));
};