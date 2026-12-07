import { createServer } from 'node:http';

export function createApiServer() {
  return createServer((request, response) => {
    if (request.method === 'GET' && request.url === '/health') {
      response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify({ status: 'ok' }));
      return;
    }

    if (request.method === 'GET' && request.url === '/hello') {
      response.writeHead(200, {
        'content-type': 'application/json; charset=utf-8'
      });

      response.end(JSON.stringify({ message: 'Hello, world!' }));
      return;
    }

    response.writeHead(404, { 'content-type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'Not found' }));
  });

}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT ?? 3000);
  createApiServer().listen(port, '0.0.0.0', () => console.log(`API disponível na porta ${port}`));
}
