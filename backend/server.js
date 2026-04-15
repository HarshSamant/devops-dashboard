const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/api/status', (req, res) => {
  res.json({
    status: "✅ Success",
    time: new Date().toLocaleString()
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
