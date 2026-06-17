const fs = require('fs');
const path = require('path');

const dirs = ['config', 'models', 'controllers', 'routes', 'middleware'];
dirs.forEach(dir => fs.mkdirSync(path.join(__dirname, dir), { recursive: true }));

// config/database.js
fs.writeFileSync(path.join(__dirname, 'config', 'database.js'), `
const { Sequelize } = require('sequelize');
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});
module.exports = sequelize;
`);

// server.js
fs.writeFileSync(path.join(__dirname, 'server.js'), `
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const { User, Task, Habit, HabitCompletion, JournalEntry, Event, Note } = require('./models');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const habitRoutes = require('./routes/habits');
const journalRoutes = require('./routes/journal');
const eventRoutes = require('./routes/events');
const noteRoutes = require('./routes/notes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/notes', noteRoutes);

const PORT = process.env.PORT || 5000;

sequelize.sync({ force: false }).then(() => {
  console.log('Database synced');
  app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));
});
`);

// middleware/authMiddleware.js
fs.writeFileSync(path.join(__dirname, 'middleware', 'authMiddleware.js'), `
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    req.userData = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Authentication failed' });
  }
};
`);

console.log('Basic setup complete');
