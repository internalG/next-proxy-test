// server.js
'use strict';

import http from 'node:http';
import net from 'node:net';

function log(req) {
  console.log('----- Received Request -----');
  console.log(`${req.method} ${req.url} HTTP/${req.httpVersion}`);
  for (const header in req.headers) {
    console.log(`${header}: ${req.headers[header]}`);
  }
}

const server = http.createServer((req, res) => {
  log(req);
  const [hostname, port] = req.headers.host.split(':');
  const targetPort = port || 80;

  const url = new URL(req.url);
  const options = {
    hostname: hostname,
    port: targetPort,
    path: url.pathname + url.search,
    method: req.method,
    headers: req.headers
  };
  delete options.headers['proxy-connection'];

  const proxyReq = http.request(options, proxyRes => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res, { end: true });
  });

  proxyReq.on('error', err => {
    console.error('Proxy request error: ', err);
    res.destroy();
  });

  res.on('error', (err) => {
    console.error('Error on proxy request response', err.message);
  });

  req.pipe(proxyReq, { end: true });
});

server.on('connect', function (req, clientSocket, head) {
  log(req);
  const [hostname, port] = req.url.split(':');

  clientSocket.on('close', () => {
    console.error('Client close');
  });

  clientSocket.on('error', (err) => {
    console.error('Error on CONNECT tunnel client', err.message);
  });

  const serverSocket = net.connect(port, hostname, () => {
    clientSocket.write(
      'HTTP/1.1 200 Connection Established\r\n' +
      'Proxy-agent: Node.js-Proxy\r\n' +
      '\r\n' +
      ''
    );
    serverSocket.write(head);
    clientSocket.pipe(serverSocket);
    serverSocket.pipe(clientSocket);
  });

  serverSocket.on('error', (err) => {
    console.error('Error on CONNECT tunnel:', err.message);
    clientSocket.write('HTTP/1.1 500 Connection Error\r\n\r\n');
    clientSocket.end();
  });
});

server.on('upgrade', (req, clientSocket, head) => {
  console.log('----- Upgrade Request -----');

  clientSocket.on('error', (err) => {
    console.error('Error on upgrade client', err.message);
  });

  const [hostname, port] = req.headers.host.split(':');
  const serverSocket = net.connect(port || 80, hostname,
    () => {
      const url = new URL(req.url);
      const path = url.pathname + url.search;
      console.log(`Upgrading to WebSocket at ${hostname}:${port || 80}${path}`);
      serverSocket.write(head);
      clientSocket.pipe(serverSocket);
      serverSocket.pipe(clientSocket);
    });
  serverSocket.on('error', (err) => {
    console.error('Error on upgrade:', err.message);
    clientSocket.write('HTTP/1.1 500 Connection Error\r\n\r\n');
    clientSocket.end();
  });
});

server.listen(8000, '127.0.0.1', () => {
  const { address, port } = server.address();
  console.log(`Proxy server listening on http://${address}:${port}`);
});