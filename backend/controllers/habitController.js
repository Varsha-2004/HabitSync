const db = require('../config/db');

exports.createHabit = (req, res) => {
  db.query('INSERT INTO habits (user_id, name) VALUES (?, ?)', [req.user.id, req.body.name], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ msg: 'Habit created' });
  });
};

exports.getHabits = (req, res) => {
  db.query('SELECT * FROM habits WHERE user_id = ?', [req.user.id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.checkinHabit = (req, res) => {
  const habitId = req.params.id;
  const today = new Date().toISOString().split('T')[0];
  db.query('INSERT INTO checkins (habit_id, checkin_date) VALUES (?, ?)', [habitId, today], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ msg: 'Checked in' });
  });
};

exports.getStats = (req, res) => {
  db.query('SELECT checkin_date FROM checkins WHERE habit_id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};