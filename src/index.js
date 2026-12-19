const express = require('express');
const cors = require('cors');
const app = express();

const PORT = 3000;

const userRoute = require('./routes/user.route');

app.use(cors());
app.use(express.json())

app.get('/', (_, res) => {
  res.send('API running')
});

// route
app.use('/api/user', userRoute);

app.listen(PORT, () => {
  console.log(`Listening on port http://localhost:${PORT}`)
})