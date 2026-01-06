const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Dj@310503",
    database: "smart_waste"
});

db.connect(err => {
    if (err) console.log(err);
    else console.log("MySQL Connected!");
});

// Default route
app.get("/", (req, res) => {
    res.send("Backend running...");
});

// --------------------------------------------------
// 🚀 Register API
// --------------------------------------------------
app.post("/register", (req, res) => {

  const { name, email, phone, password, role } = req.body;

  const sql = "INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, phone, password, role], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json({ message: "User registered successfully" });
  });
});
// --------------------------------------------------
// 🚀 Login  API
// --------------------------------------------------

// Simple Login (no JWT) - add to server.js
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Query for user by email
  const sql = "SELECT user_id, name, email, password, role, phone FROM users WHERE email = ?";
  db.query(sql, [email], (err, results) => {
    if (err) return res.status(500).json({ error: err.sqlMessage || err });

    if (results.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = results[0];

    // Simple password check (plain text). If you're storing hashed passwords use bcrypt.compare instead.
    if (user.password !== password) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    // Success — return basic user info (do NOT return password)
    const safeUser = {
      user_id: user.user_id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    };

    return res.json({ message: "Login successful", user: safeUser });
  });
});




// --------------------------------------------------
// 🚀 USER API
// --------------------------------------------------
app.post("/register", (req, res) => {
    const { name, email, password, role } = req.body;

    const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, email, password, role], (err, result) => {
        if (err) return res.json({ error: err });
        res.json({ message: "User Registered Successfully" });
    });
});

app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) return res.json(err);
        res.json(result);
    });
});


// --------------------------------------------------
// 🚀 BINS API
// --------------------------------------------------
app.post("/bins", (req, res) => {
    const { location, fill_level, last_collected, status } = req.body;

    const sql = "INSERT INTO bins (location, fill_level, last_collected, status) VALUES (?, ?, ?, ?)";
    db.query(sql, [location, fill_level, last_collected, status], (err) => {
        if (err) return res.json(err);
        res.json({ message: "Bin Added Successfully" });
    });
});

app.get("/bins", (req, res) => {
    db.query("SELECT * FROM bins", (err, result) => {
        if (err) return res.json(err);
        res.json(result);
    });
});


// --------------------------------------------------
// 🚀 DRIVERS API
// --------------------------------------------------
app.post("/drivers", (req, res) => {
    const { name, phone } = req.body;

    const sql = "INSERT INTO drivers (name, phone) VALUES (?, ?)";
    db.query(sql, [name, phone], (err) => {
        if (err) return res.json(err);
        res.json({ message: "Driver Added Successfully" });
    });
});

app.get("/drivers", (req, res) => {
    db.query("SELECT * FROM drivers", (err, result) => {
        if (err) return res.json(err);
        res.json(result);
    });
});


// --------------------------------------------------
// 🚀 COLLECTIONS API
// --------------------------------------------------
app.post("/collections", (req, res) => {
    const { bin_id, driver_id, date, status } = req.body;

    const sql = "INSERT INTO collections (bin_id, driver_id, date, status) VALUES (?, ?, ?, ?)";
    db.query(sql, [bin_id, driver_id, date, status], (err) => {
        if (err) return res.json(err);
        res.json({ message: "Collection Added Successfully" });
    });
});

app.get("/collections", (req, res) => {
    db.query(`SELECT c.collect_id, b.location, d.name AS driver, c.date, c.status
              FROM collections c 
              JOIN bins b ON c.bin_id = b.bin_id
              JOIN drivers d ON c.driver_id = d.driver_id`,
        (err, result) => {
            if (err) return res.json(err);
            res.json(result);
        });
});


// --------------------------------------------------
// Start Server
// --------------------------------------------------
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
