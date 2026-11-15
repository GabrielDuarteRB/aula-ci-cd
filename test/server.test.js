import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApiServer } from '../src/server.js';

let server;
let baseUrl;
before(async () => {
  server = createApiServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});
after(async () => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));

test('GET /health retorna status ok', async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});
test('rota desconhecida retorna 404', async () => {
  const response = await fetch(`${baseUrl}/nao-existe`);
  assert.equal(response.status, 404);
});
