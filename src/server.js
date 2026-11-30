require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const emprestimos = require('./routes/emprestimos');
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'ok' }));
app.use('/emprestimos', emprestimos);

// Tratamento central de erros
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const msg = Object.values(err.errors).map((e) => e.message).join(' ');
    return res.status(400).json({ erro: msg });
  }
  if (err.name === 'CastError') return res.status(400).json({ erro: 'Valor inválido.' });
  console.error(err);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
});

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB conectado');
    app.listen(PORT, '0.0.0.0', () => console.log(`API rodando na porta ${PORT}`));
  })
  .catch((e) => {
    console.error('Falha ao conectar no MongoDB:', e.message);
    process.exit(1);
  });
