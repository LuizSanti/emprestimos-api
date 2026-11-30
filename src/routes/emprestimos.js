const express = require('express');
const mongoose = require('mongoose');
const Emprestimo = require('../models/Emprestimo');

const router = express.Router();
const CAMPOS = ['item', 'pessoa', 'observacao', 'dataLimite', 'devolvido'];

// Só aceita os campos esperados (evita gravar lixo vindo do cliente)
const filtrar = (body) =>
  Object.fromEntries(Object.entries(body).filter(([k]) => CAMPOS.includes(k)));

const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ erro: 'ID inválido.' });
  next();
});

// CREATE
router.post('/', wrap(async (req, res) => {
  const criado = await Emprestimo.create(filtrar(req.body));
  res.status(201).json(criado);
}));

// READ (lista) - pendentes primeiro, depois por data limite
router.get('/', wrap(async (req, res) => {
  const lista = await Emprestimo.find().sort({ devolvido: 1, dataLimite: 1, createdAt: -1 });
  res.json(lista);
}));

// READ (um)
router.get('/:id', wrap(async (req, res) => {
  const doc = await Emprestimo.findById(req.params.id);
  if (!doc) return res.status(404).json({ erro: 'Empréstimo não encontrado.' });
  res.json(doc);
}));

// UPDATE
router.put('/:id', wrap(async (req, res) => {
  const doc = await Emprestimo.findByIdAndUpdate(req.params.id, filtrar(req.body), {
    new: true,
    runValidators: true,
  });
  if (!doc) return res.status(404).json({ erro: 'Empréstimo não encontrado.' });
  res.json(doc);
}));

// DELETE
router.delete('/:id', wrap(async (req, res) => {
  const doc = await Emprestimo.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ erro: 'Empréstimo não encontrado.' });
  res.status(204).end();
}));

module.exports = router;
