const express = require("express");
const databaseConnection = require('./database');
const bookRouter= require("./routes/book.routes");
const cors=require("cors")

databaseConnection()

const app = express();
app.use(express.json()); //middleware
app.use(cors());

app.get('/', (req, res) => {
  res.send('Welcome to the homepage!');
});

app.use('/book',bookRouter);

app.listen(8000, () => {
  console.log('Port listening on 8000');
});