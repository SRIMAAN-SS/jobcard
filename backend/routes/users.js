const express = require('express');
const User = require('../models/User');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all users (Admin/Manager only)
router.get('/', auth, authorize('Workshop Manager'), async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get technicians only
router.get('/technicians', auth, async (req, res) => {
  try {
    const technicians = await User.find({ role: 'Technician' }).select('-password');
    res.json(technicians);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

