const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.all('*', (req, res) => {
  const now = new Date();
  res.json({
    currentDateTime: now.toISOString(),
  });
});

app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});
