
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["POST", "GET"],
}));

app.use(express.json());

// ----------------------------------------------------
// PostgreSQL CONNECTION
// ----------------------------------------------------
const db = new Pool({
  user: "postgres",
  host: "localhost",
  database: "education",   // ✔ YOUR DATABASE
  password: "Sudheer@123",
  port: 5432,
});

// Show connected DB
db.query("SELECT current_database()", (err, result) => {
  console.log("📌 Connected to DB:", result.rows[0].current_database);
});

// ----------------------------------------------------
// LOGIN API (with DEBUGGING)
// ----------------------------------------------------
app.post("/login", async (req, res) => {
  const { studentId, password } = req.body;

  console.log("\n==============================");
  console.log("📩 Received login request:");
  console.log("➡ Student ID:", studentId);
  console.log("➡ Password entered:", password);

  try {
    const result = await db.query(
      "SELECT * FROM users WHERE studentId = $1",
      [studentId]
    );

    if (result.rows.length === 0) {
      console.log("❌ No user found for:", studentId);
      return res.json({ success: false });
    }

    const user = result.rows[0];

    console.log("🔐 Stored hashed password:", user.password);

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);

    console.log("🔍 Password match result:", isMatch);

    if (!isMatch) {
      console.log("❌ Incorrect password");
      return res.json({ success: false });
    }

    console.log("✅ LOGIN SUCCESS:", user.name);

    res.json({
  success: true,
  user: {
    studentId: user.studentid,
    name: user.name,
    email: user.email,
    phone: user.phone
  }
});

  } catch (err) {
    console.log("🔥 Server error:", err);
    res.json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// SIGNUP API (bcrypt hashed password)
// ----------------------------------------------------
app.post("/signup", async (req, res) => {
  const { name, phone, email, password } = req.body;

  console.log("\n==============================");
  console.log("📩 Received signup request:", req.body);

  try {
    // Auto-generate IDs
    const idResult = await db.query("SELECT COUNT(*) FROM users");
    const count = Number(idResult.rows[0].count) + 1;
    const studentId = "STU" + count.toString().padStart(3, "0");

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.query(
      "INSERT INTO users (studentId, name, phone, email, password) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [studentId, name, phone, email, hashedPassword]
    );

    console.log("✅ SIGNUP SUCCESS:", studentId);

    res.json({
      success: true,
      studentId,
      user: result.rows[0],
    });

  } catch (err) {
    console.log("🔥 Signup error:", err);
    res.json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
app.listen(5000, () => console.log("🚀 Backend running at http://localhost:5000"));
