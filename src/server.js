import { createServer } from './app.js';

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const HOST = process.env.HOST || '0.0.0.0';

const server = createServer();

server.listen(PORT, HOST, () => {
  console.log(`health-service listening on http://${HOST}:${PORT}`);
});

export { server };
