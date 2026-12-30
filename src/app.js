const express = require('express');

const app = express();

const products = [
  { id: 1, name: 'Arroz', stock: 25 },
  { id: 2, name: 'Aceite', stock: 10 },
];

app.get('/', (req, res) => {
  res.send('Inventario Express en funcionamiento');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Sistema de inventario activo' });
});

app.get('/products', (req, res) => {
  res.json(products);
});

module.exports = app;
