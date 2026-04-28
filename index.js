const express = require("express");

const app = express();
app.use(express.json());

app.post("/requests", async (req, res) => {
  try {
    const { title } = req.body;

    const response = await fetch(
      `${process.env.APPROVAL_SERVICE_URL}/approvals/123`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    res.json({
      message: "Solicitud creada",
      approval: data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: error.message,
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("request-service running");
});