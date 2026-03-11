const { Pool } = require("pg");

const pool = new Pool({
  user: "tugas_react",       
  host: "localhost",
  database: "tugas_react_db",  
  password: "tugas123",
  port: 5432
});

module.exports = pool;