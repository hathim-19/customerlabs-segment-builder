const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 3002;

// Enable CORS for all routes
app.use(cors());
app.use(bodyParser.json());

// Proxy endpoint that forwards requests to webhook.site
app.post("/api/save-segment", async (req, res) => {
  try {
    const webhookUrl =
      "https://webhook.site/b05caa47-25dd-4b6e-b87f-30760eb57288";

    // Use dynamic import for node-fetch v3
    const fetch = (await import("node-fetch")).default;

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req.body),
    });

    if (response.ok) {
      res.status(200).json({ message: "Segment saved successfully" });
    } else {
      throw new Error("Webhook site returned " + response.status);
    }
  } catch (error) {
    console.error("Error forwarding request:", error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Proxy server running at http://localhost:${port}`);
});
