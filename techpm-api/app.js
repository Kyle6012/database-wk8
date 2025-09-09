const express = require('express');
const bodyParser = require('body-parser');

const usersRouter = require('./routes/users');
const projectsRouter = require('./routes/projects');
const tasksRouter = require('./routes/tasks');

const app = express();
app.use(bodyParser.json());

app.use('/api/users', usersRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/tasks', tasksRouter);

app.get('/', (req, res) => {
  res.send('Project Management API. Endpoints: /api/users, /api/projects, /api/tasks');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
