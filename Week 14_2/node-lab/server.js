// Node.js lab: a simple HTTP server (no Express)
require('dotenv').config();            // load .env FIRST, before reading process.env

const http = require('http');
const path = require('path');
const { promises: fsp } = require('fs');

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Send a response. Status and headers are set ONCE, here.
function send(res, status, body, type = 'text/plain') {
  res.writeHead(status, {
    'Content-Type': type,
    'Access-Control-Allow-Origin': '*',   // lets the GitHub Pages site call this server
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'GET' && req.url === '/') {
      send(res, 200, 'Welcome');
    } else if (req.method === 'GET' && req.url === '/time') {
      send(res, 200, JSON.stringify({ time: new Date().toISOString() }), 'application/json');
    } else if (req.method === 'GET' && req.url === '/data') {
      // Bonus: read a JSON file with fs and return it
      const json = await fsp.readFile(DATA_FILE, 'utf8');
      send(res, 200, json, 'application/json');
    } else {
      send(res, 404, 'Not Found');
    }
  } catch (err) {
    console.error(err);
    send(res, 500, 'Internal Server Error');   // never let a handler crash the process
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
