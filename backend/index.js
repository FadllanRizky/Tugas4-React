const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const SECRET_KEY = "tugas_react_secret";

/* =========================
   TEST SERVER
========================= */

app.get("/", (req, res) => {
  res.send("Backend React API Running 🚀");
});

/* =========================
   REGISTER
========================= */

app.post("/register", async (req, res) => {
  try {
    const { gmail, username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (gmail, username, password) VALUES ($1,$2,$3) RETURNING *",
      [gmail, username, hashedPassword]
    );

    res.json({
      message: "Register berhasil",
      user: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Register gagal" });
  }
});

/* =========================
   LOGIN
========================= */

app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE username=$1",
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "User tidak ditemukan"
      });
    }

    const user = result.rows[0];

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({
        message: "Password salah"
      });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login berhasil",
      token: token
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login gagal" });
  }
});

app.get("/clients", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM client_tb ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil data client" });
  }
});

app.post("/clients", async (req, res) => {
  try {
    const { name, email, job, rate, isactive } = req.body;

    const result = await pool.query(
      "INSERT INTO client_tb (name,email,job,rate,isactive) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [name, email, job, rate, isactive]
    );

    res.json({
      message: "Client berhasil ditambahkan",
      client: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal menambah client" });
  }
});

app.put("/clients/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, job, rate } = req.body;

    await pool.query(
      "UPDATE client_tb SET name=$1,email=$2,job=$3,rate=$4 WHERE id=$5",
      [name, email, job, rate, id]
    );

    res.json({ message: "Client berhasil diupdate" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Update gagal" });
  }
});

app.delete("/clients/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM client_tb WHERE id=$1",
      [id]
    );

    res.json({ message: "Client berhasil dihapus" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Delete gagal" });
  }
});

app.patch("/clients/status/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { isactive } = req.body;

    await pool.query(
      "UPDATE client_tb SET isactive=$1 WHERE id=$2",
      [isactive, id]
    );

    res.json({ message: "Status client berhasil diubah" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Update status gagal" });
  }
});
/* =========================
   SERVER
========================= */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});