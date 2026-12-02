const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello from jenkins, added webhook succesfully , we are from 02 dec Devops batch');
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
