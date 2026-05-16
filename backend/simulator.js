const pool = require('./db');
const alertPool = require('./dbAlert'); // alert DB
const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:5000');

setInterval(async () => {
  const speed = Math.random() * 180;

  // insert into DB
  await pool.query(
    'INSERT INTO speed_data(speed) VALUES($1)',
    [speed]
  );
  if (speed > 100) {
    await alertPool.query(
      'INSERT INTO overspeed_data(speed) VALUES($1)',
      [speed]
    );

    console.log('Overspeed saved:', speed.toFixed(2));
  }
  // send to WS
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ speed }));
  }

  console.log('Speed:', speed.toFixed(2));
}, 1000);