const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access denied. Token missing.' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token.' });
    req.user = user;
    next();
  });
}

// GET habits for logged-in user
router.get('/', verifyToken, (req, res) => {
  const userId = req.user.id;
  const query = 'SELECT * FROM habits WHERE user_id = ?';

  db.query(query, [userId], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error.' });
    res.json(results);
  });
});

// POST create new habit
router.post('/', verifyToken, (req, res) => {
  const { habit, date } = req.body;
  const userId = req.user.id;

  if (!habit || !date) {
    return res.status(400).json({ error: 'Habit name and date are required.' });
  }

  const query = 'INSERT INTO habits (user_id, habit, date) VALUES (?, ?, ?)';
  db.query(query, [userId, habit, date], (err, result) => {
    if (err) return res.status(500).json({ error: 'Database insert error.' });
    res.status(201).json({ message: 'Habit added successfully!' });
  });
});

module.exports = router;
