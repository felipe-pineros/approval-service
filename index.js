const express = require("express");
const fetch = require("node-fetch");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

const APPROVAL_SERVICE_URL = process.env.APPROVAL_SERVICE_URL || "http://localhost:3001";

app.post("/requests", async (req, res) => {
  try {
    const { title } = req.body;

    // guardar en BD
    const result = await pool.query(
      "INSERT INTO requests (title, status) VALUES ($1, $2) RETURNING *",
      [title, "created"]
    );

    const request = result.rows[0];

    // llamar al otro microservicio
    const response = await fetch(
      `${APPROVAL_SERVICE_URL}/approvals/${request.id}`,
      { method: "POST" }
    );

    const approvalData = await response.json();

    res.json({
      request,
      approvalData
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("request-service running");
});