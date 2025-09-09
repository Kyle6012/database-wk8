const express = require('express');
const router = express.Router();
const pool = require('../db');

// Create project
router.post('/', async (req, res) => {
  const { name, description, start_date, end_date } = req.body;
  if (!name) return res.status(400).json({ error: 'name required' });

  try {
    const [result] = await pool.execute(
      `INSERT INTO projects (name, description, start_date, end_date) VALUES (?, ?, ?, ?)`,
      [name, description, start_date, end_date]
    );
    const [rows] = await pool.execute(`SELECT * FROM projects WHERE project_id = ?`, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

// List projects
router.get('/', async (req, res) => {
  const [rows] = await pool.execute(`SELECT * FROM projects`);
  res.json(rows);
});

module.exports = router;
