# API – Controle de Empréstimos

Node.js + Express + Mongoose.

## Rodando
```bash
npm install
cp .env.example .env   # ajuste MONGO_URI (local ou Atlas)
npm run dev
```

## Endpoints
| Método | Rota | Descrição |
|---|---|---|
| POST | /emprestimos | Cria |
| GET | /emprestimos | Lista |
| GET | /emprestimos/:id | Busca um |
| PUT | /emprestimos/:id | Atualiza (parcial) |
| DELETE | /emprestimos/:id | Remove |

Exemplo de corpo:
```json
{ "item": "Furadeira", "pessoa": "Carlos", "observacao": "Com 3 brocas", "dataLimite": "2026-12-20T00:00:00.000Z" }
```
