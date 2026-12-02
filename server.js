const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

let requestCount = 0;

const podName = process.env.HOSTNAME || os.hostname();

function getPodIP() {
  if (process.env.POD_IP) {
    return process.env.POD_IP;
  }

  const interfaces = os.networkInterfaces();

  for (const interfaceName of Object.keys(interfaces)) {
    for (const network of interfaces[interfaceName]) {
      if (network.family === "IPv4" && !network.internal) {
        return network.address;
      }
    }
  }

  return "127.0.0.1";
}

// Serve frontend files
app.use(express.static("public"));

// API to get Pod information
app.get("/api/info", (req, res) => {
  requestCount++;

  res.set("Cache-Control", "no-store");

  res.json({
    status: "Running",
    podName: podName,
    podIP: getPodIP(),
    version: process.env.APP_VERSION || "v1.0",
    requestCount: requestCount,
    timestamp: new Date().toLocaleString(),
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "Healthy",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Pod Scaling Monitor running on port ${PORT}`);
  console.log(`Server hostname: ${podName}`);
});
