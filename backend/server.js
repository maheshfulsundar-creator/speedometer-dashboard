const express = require('express');
const cors = require('cors');
const http = require('http');
const WebSocket = require('ws');
const pool = require('./db');

const app = express();
app.use(cors());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

setInterval(async () => {
    const result = await pool.query(
      'SELECT speed FROM speed_data ORDER BY created_at DESC LIMIT 1'
    );
  
    if (result.rows.length > 0) {
      broadcast(result.rows[0]);
    }
  }, 2000);

//  broadcast helper
function broadcast(data) {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

// WebSocket connection
wss.on('connection', ws => {
  console.log('Client connected');
});

// REST API (history)
app.get('/history', async (req, res) => {
  const result = await pool.query(`
    SELECT speed, created_at
    FROM speed_data
    ORDER BY created_at DESC
    LIMIT 50
  `);

  res.json(result.rows.reverse());
});

const alertPool = require('./dbAlert');

app.get('/alerts', async (req, res) => {
  const result = await alertPool.query(`
    SELECT speed, created_at
    FROM overspeed_data
    ORDER BY created_at DESC
    LIMIT 50
  `);

  res.json(result.rows);
});

//  start server
server.listen(5000, () => {
  console.log('Server running on port 5000');
});