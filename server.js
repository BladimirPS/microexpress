const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hola Mundo al Microservicio!');
});

app.listen(3000, () => {
  console.log('Microservicio corriendo en http://localhost:3000');
});