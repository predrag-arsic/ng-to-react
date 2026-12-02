// Minimal mock API shared by the ng and react apps. No dependencies.
// Run: node api/server.mjs
import { createServer } from 'node:http';

const PORT = 3001;
const DELAY_MS = 1500; // simulate a slow backend

const formState = {
  name: 'Jane Doe',
  date: '2026-12-24',
};

const server = createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'GET' && req.url === '/api/form') {
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(formState));
    }, DELAY_MS);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`Mock API on http://localhost:${PORT}/api/form (delay ${DELAY_MS}ms)`);
});
