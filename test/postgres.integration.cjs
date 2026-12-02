const assert = require('node:assert/strict');
const test = require('node:test');
const { Client } = require('pg');

test('grava e consulta um produto no PostgreSQL', async () => {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  await client.connect();

  try {
    await client.query('CREATE TEMP TABLE produtos (nome text NOT NULL)');
    await client.query('INSERT INTO produtos (nome) VALUES ($1)', ['Caderno']);

    const { rows } = await client.query('SELECT nome FROM produtos');

    assert.deepEqual(rows, [{ nome: 'Caderno' }]);
  } finally {
    await client.end();
  }
});