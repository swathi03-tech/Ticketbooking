const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Create an Express application
const app = express();
const port = 4000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/edutechx')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('Error connecting to MongoDB:', err));

// Define a schema for the contact messages
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

// User schema for signup/login
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  username: String,
  password: { type: String, required: true },
  phone: String
});

const Contact = mongoose.model('Contact', contactSchema);
const User = mongoose.model('User', userSchema);

// POST route to handle contact form submission
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  const newMessage = new Contact({
    name,
    email,
    message
  });

  newMessage.save()
    .then(() => res.json({ message: 'Your message has been sent!' }))
    .catch((err) => res.status(500).json({ error: 'There was an error saving your message.' }));
});

// POST route to handle user signup
app.post('/signup', async (req, res) => {
  const { email, username, password, phone } = req.body;

  // Check if the email is already in use
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ error: 'Email is already in use' });
  }

  // Hash the password before saving
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    email,
    username,
    password: hashedPassword,
    phone
  });

  newUser.save()
    .then(() => res.json({ message: 'Signup successful!' }))
    .catch((err) => res.status(500).json({ error: 'Error during signup' }));
});

// POST route to handle user login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ error: 'User not found' });
  }

  // Compare the entered password with the stored hashed password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }

  // Generate a JWT token
  const token = jwt.sign({ userId: user._id }, 'your_jwt_secret', { expiresIn: '1h' });

  res.json({ message: 'Login successful', token });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
