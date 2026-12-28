/*Create a simple express.js server an HTML file using fs mudule */
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.get('/', (req, res) => {
  const htmlPath = path.join(__dirname, 'index.html');
  fs.readFile(htmlPath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading HTML file');
    } else {
      res.send(data);
    }
  });
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

