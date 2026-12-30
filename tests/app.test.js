const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

let server;
let url;

before(() => new Promise((resolve) => {
  server = app.listen(0, () => {
    url = `http://127.0.0.1:${server.address().port}`;
    resolve();
  });
}));

after(() => server.close());

test('GET / responde 200', async () => {
  const res = await fetch(`${url}/`);
  assert.strictEqual(res.status, 200);
});

test('GET /health informa que el sistema está activo', async () => {
  const res = await fetch(`${url}/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), {
    status: 'ok',
    message: 'Sistema de inventario activo',
  });
});

test('GET /products devuelve Arroz y Aceite con su stock', async () => {
  const res = await fetch(`${url}/products`);
  const data = await res.json();
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(
    data.map(({ name, stock }) => ({ name, stock })),
    [{ name: 'Arroz', stock: 25 }, { name: 'Aceite', stock: 10 }],
  );
});
