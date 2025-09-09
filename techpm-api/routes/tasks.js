const express = require('express');
const router = express.Router();
const pool = require('../db');

// Create task
router.post('/', async (req, res) => {
  const { project_id, assigned_to, title, description, status, priority, due_date } = req.body;
  if (!project_id || !title) return res.status(400).json({ error: 'project_id and title required' });

  try {
    const [result] = await pool.execute(
      `INSERT INTO tasks (project_id, assigned_to, title, description, status, priority, due_date) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [project_id, assigned_to, title, description, status, priority, due_date]
    );
    const [rows] = await pool.execute(`SELECT * FROM tasks WHERE task_id = ?`, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

// List tasks
router.get('/', async (req, res) => {
  const [rows] = await pool.execute(`SELECT * FROM tasks`);
  res.json(rows);
});

module.exports = router;
