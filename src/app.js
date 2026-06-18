import http from 'node:http';

/**
 * Core request handler for the service.
 *
 * Routes:
 *   GET /health -> 200 "OK"
 *   *           -> 404 "Not Found"
 *
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 */
export function requestHandler(req, res) {
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('OK');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
}

/**
 * Create an HTTP server wired to the request handler.
 *
 * @returns {http.Server}
 */
export function createServer() {
  return http.createServer(requestHandler);
}
