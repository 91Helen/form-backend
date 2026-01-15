require('dotenv').config();   
require('./db');              

const express = require('express');
const app = express();
const routes = require('./routes');


app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));


app.use(routes);


const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
