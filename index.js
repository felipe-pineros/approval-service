const express = require("express");

const app = express();
app.use(express.json());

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
});