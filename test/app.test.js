import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

import { createServer } from '../src/app.js';

test('GET /health responds with 200 and "OK"', async () => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');

  try {
    const { port } = server.address();
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    const body = await res.text();

    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /text\/plain/);
    assert.equal(body, 'OK');
  } finally {
    server.close();
    await once(server, 'close');
  }
});

test('unknown route responds with 404 and "Not Found"', async () => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');

  try {
    const { port } = server.address();
    const res = await fetch(`http://127.0.0.1:${port}/does-not-exist`);
    const body = await res.text();

    assert.equal(res.status, 404);
    assert.equal(body, 'Not Found');
  } finally {
    server.close();
    await once(server, 'close');
  }
});

test('non-GET method on /health responds with 404', async () => {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');

  try {
    const { port } = server.address();
    const res = await fetch(`http://127.0.0.1:${port}/health`, { method: 'POST' });

    assert.equal(res.status, 404);
  } finally {
    server.close();
    await once(server, 'close');
  }
});
