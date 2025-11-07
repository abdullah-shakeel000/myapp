/*
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from Node.js server!\n');
});

const PORT = 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server is running on http://127.0.0.1:${PORT}`);
}

*/

/*
const express = require('express');
const path = require('path');
const app = express();

// Serve static files (CSS, images, etc.) from the "loginPage" folder
app.use(express.static(path.join(__dirname, 'loginPage')));

// Route for homepage → serve login.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'loginPage', 'login.html'));
});

// Start server
app.listen(3000, "0.0.0.0", () => {
  console.log("🚀 Server running at http://localhost:3000");
});

*/

// myserver.js
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end("<h1>Login Page Loaded Successfully!</h1>");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on http://0.0.0.0:3000");
});


