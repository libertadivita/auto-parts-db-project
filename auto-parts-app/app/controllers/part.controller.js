const db = require("../models");
const Part = db.part;
const Op = db.Sequelize.Op;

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