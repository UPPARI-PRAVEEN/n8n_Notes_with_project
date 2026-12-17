const express = require("express");

const app = express();

app.use(express.json());

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;

if (!N8N_WEBHOOK_URL) {
  console.error("N8N_WEBHOOK_URL environment variable is required.");
  process.exit(1);
}

app.post("/api/submit", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required",
      });
    }

    const payload = {
      name,
      email,
      phone,
      message,
      source: "Node.js API",
      createdAt: new Date().toISOString(),
    };

    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();

    let n8nResponse;
    try {
      n8nResponse = JSON.parse(responseText);
    } catch {
      n8nResponse = responseText;
    }

    if (!response.ok) {
      return res.status(502).json({
        success: false,
        message: "n8n webhook returned an error",
        n8nResponse,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Data sent to n8n successfully",
      data: payload,
      n8nResponse,
    });
  } catch (error) {
    console.error("Webhook Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to communicate with n8n",
      error: error.message,
    });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
