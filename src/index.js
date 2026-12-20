const express = require('express');
const cors = require('cors');
const app = express();
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const userRoute = require('./routes/user.route');

dotenv.config();
app.use(cors());
app.use(express.json())

const PORT = process.env.PORT || 3000;

const uri = process.env.DB_URI;
mongoose.connect(uri);

const connection = mongoose.connection;
connection.once('open', () => {
  console.log('Mongoose DB connected established successfully');
})

app.get('/', (_, res) => {
  res.send('API running')
});

// route
app.use('/api/user', userRoute);

app.listen(PORT, () => {
  console.log(`Listening on port http://localhost:${PORT}`)
})