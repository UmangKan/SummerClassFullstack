const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/professionalsDB')
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Error connecting to MongoDB:', err));
//import routes
const professionalsRoutes = require('./routes/professionalsRoutes');
app.use('/api/professionals', professionalsRoutes);

// import professionals data
const professionals = require('./data/professionals');

app.get('/api/professionals', (req, res) => {
  res.json(professionals);
});



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});