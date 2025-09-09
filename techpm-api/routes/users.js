const express = require('express');
const router = express.Router();
const pool = require('../db');

// Create user
router.post('/', async (req, res) => {
  const { name, email, role = 'developer' } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'name and email required' });

  try {
    const [result] = await pool.execute(
      `INSERT INTO users (name, email, role) VALUES (?, ?, ?)`,
      [name, email, role]
    );
    const [rows] = await pool.execute(`SELECT * FROM users WHERE user_id = ?`, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

// List users
router.get('/', async (req, res) => {
  const [rows] = await pool.execute(`SELECT * FROM users`);
  res.json(rows);
});

module.exports = router;
