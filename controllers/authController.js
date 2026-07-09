const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const users = require('../data/users')

const register = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const existingUser = users.find((user) => user.email === email);
  if (existingUser) {
    return res.status(409).json({ message: 'User already exists' });
  }  

  const hashedPassword = bcrypt.hashSync(password, 10);

  const newUser = {
    id: users.length + 1,
    email,
    password: hashedPassword,
  };

  users.push(newUser);

  res.status(201).json({ 
    message: 'User registered successfully', 
    userId: newUser.id,
    email: newUser.email 
  });
}

module.exports = { register };