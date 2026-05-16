
const express = require('express');
const cors = require('cors');
const http = require('http');
const WebSocket = require('ws');
const fs = require('fs');

const app = express();
app.use(cors());
// app.use(cors({
//   origin: "http://localhost:3000"
// }));
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Broadcast helper
function broadcast(data) {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

// Watch JSON file for changes
fs.watchFile('./speed.json', () => {
  const raw = fs.readFileSync('./speed.json');
  const data = JSON.parse(raw);

  broadcast(data);
});

// API for history (optional mock)
let history = [];

fs.watchFile('./speed.json', () => {
  const data = JSON.parse(fs.readFileSync('./speed.json'));

  history.push({
    speed: data.speed,
    time: new Date().toLocaleTimeString()
  });

  if (history.length > 100) history.shift();
});

app.get('/history', (req, res) => {
  res.json(history);
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});