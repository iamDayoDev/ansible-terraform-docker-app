const express = require("express");
const app = express();

// Define a simple route
app.get("/", (req, res) => {
  res.send(" Hello from Dayo’s playground running in Docker!");
});

app.get("/health", (req, res) => {
  res.send("Your App is healthy!");
});

// Use port 3000 inside the container
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
