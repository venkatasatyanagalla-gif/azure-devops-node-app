const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to Azure DevOps End-to-End Project</h1>
    <p>This is a simple Node.js web application deployed using Azure DevOps CI/CD.</p>
    <p>Version: 1.0</p>
  `);
});

app.get("/health", (req, res) => {
  res.status(200).send("Application is healthy");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});