const { Pool } = require('pg');

const alertPool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'alertdb',
  password: '1234',
  port: 5432,
});

module.exports = alertPool;