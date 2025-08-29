
// Backend simples em Node.js com Express
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Rota de teste
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Olá do backend!' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
