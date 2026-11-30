const mongoose = require('mongoose');

const emprestimoSchema = new mongoose.Schema(
  {
    item: { type: String, required: [true, 'Informe o item emprestado.'], trim: true, maxlength: 80 },
    pessoa: { type: String, required: [true, 'Informe para quem você emprestou.'], trim: true, maxlength: 80 },
    observacao: { type: String, trim: true, default: '', maxlength: 300 },
    dataLimite: { type: Date, default: null },
    devolvido: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Emprestimo', emprestimoSchema);
