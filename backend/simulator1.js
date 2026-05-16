const fs = require('fs');

setInterval(() => {
  const speed = Math.random() * 120;

  const data = {
    speed,
    timestamp: new Date().toISOString()
  };

  fs.writeFileSync('./speed.json', JSON.stringify(data));

  console.log("Updated JSON:", data);
}, 1000);