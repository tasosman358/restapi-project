const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

const pool = new Pool({
  host: "db",
  user: "postgres",
  password: "postgres",
  database: "testdb",
  port: 5432,
});

app.get("/", (req, res) => {
  res.json({ message: "API çalışıyor 🚀" });
});

app.get("/users", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.json(result.rows);
});

app.listen(3000, () => console.log("Server 3000 portunda"));