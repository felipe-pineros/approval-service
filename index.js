const express = require("express");
<<<<<<< HEAD
=======
const fetch = require("node-fetch");
const { Pool } = require("pg");
>>>>>>> 8e5fecc777d24f3a410c5195d38f68ef99b56fd3

const app = express();
app.use(express.json());

<<<<<<< HEAD
app.get("/", (req, res) => {
  res.json({
    service: "approval-service",
    status: "running"
  });
});

app.post("/approvals/:requestId", (req, res) => {
  const { requestId } = req.params;

  res.json({
    message: "Solicitud recibida por approval-service",
    requestId,
    status: "pending_approval"
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`approval-service running on port ${PORT}`);
=======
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
>>>>>>> 8e5fecc777d24f3a410c5195d38f68ef99b56fd3
});