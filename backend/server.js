const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();   

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/mern-app-db')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const itemsRouter = require('./routes/items'); // import AFTER app exists

app.use('/items', itemsRouter); 

app.listen(5000, () => {
  console.log("Server running on port 5000");
});