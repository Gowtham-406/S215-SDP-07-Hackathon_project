const { Pool } = require("pg");
const bcrypt = require("bcryptjs");

const db = new Pool({
  user: "postgres",
  host: "localhost",
  database: "education",
  password: "Sudheer@123",
  port: 5432,
});

async function seed() {
  console.log("Seeding users...");

  await db.query("DELETE FROM users;");

  const users = [
    { id: "STU001", name: "Rahul Kumar", phone: "9876543210", email: "rahul@example.com", password: "demo123" },
    { id: "STU002", name: "Priya Sharma", phone: "9123456780", email: "priya@example.com", password: "pass123" },
    { id: "STU003", name: "Sudheer Naidu", phone: "9000012345", email: "sudheer@example.com", password: "sudheer123" },
  ];

  for (let u of users) {
    const hashed = await bcrypt.hash(u.password, 10);

    await db.query(
      "INSERT INTO users (studentId, name, phone, email, password) VALUES ($1, $2, $3, $4, $5)",
      [u.id, u.name, u.phone, u.email, hashed]
    );
  }

  console.log("Done!");
  process.exit();
}

seed();
