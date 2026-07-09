require('dotenv').config();
const express = require('express');
const app = express();
const bcrypt = require('bcryptjs');
const port = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('Connected to MongoDD'))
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

const authController = require('./controllers/authController');
app.post('/api/auth/register', authController.register);


app.post('/api/auth/login', authController.login);

const protect = require('./middleware/authMiddleware');
app.get('/api/professionals', (req, res) => {
  res.status(200).json(professionals);
});

app.post('/api/professionals', protect, (req, res) => {
  console.log(`Action performed by user with ID: ${req.user.id} and email: ${req.user.email}`);
  res.status(201).json({ message: 'Professional created successfully' });
});