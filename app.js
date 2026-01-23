const express = require('express');
// Import required Router
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
// set path for static files
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json('Hello');
});

app.listen(PORT, err => {
  if (err) {
    console.log(err);
  }
  console.log(`Server listening to PORT ${PORT}`);
});
