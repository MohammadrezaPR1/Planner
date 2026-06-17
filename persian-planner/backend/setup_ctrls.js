const fs = require('fs');
const path = require('path');

const makeController = (ModelName) => `
const { ${ModelName} } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const items = await ${ModelName}.findAll({ where: { userId: req.userData.userId } });
    res.json(items);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.create = async (req, res) => {
  try {
    const item = await ${ModelName}.create({ ...req.body, userId: req.userData.userId });
    res.status(201).json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.update = async (req, res) => {
  try {
    const item = await ${ModelName}.findOne({ where: { id: req.params.id, userId: req.userData.userId } });
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.update(req.body);
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.delete = async (req, res) => {
  try {
    const item = await ${ModelName}.findOne({ where: { id: req.params.id, userId: req.userData.userId } });
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
`;

const makeRoute = (ControllerName) => `
const express = require('express');
const router = express.Router();
const controller = require('../controllers/${ControllerName}');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, controller.getAll);
router.post('/', auth, controller.create);
router.put('/:id', auth, controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;
`;

// Auth Controller & Route
fs.writeFileSync(path.join(__dirname, 'controllers', 'authController.js'), `
const { User } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already exists' });
    
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash });
    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET || 'secret123', { expiresIn: '7d' });
    res.status(201).json({ user: { id: user.id, name: user.name, email: user.email }, token });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET || 'secret123', { expiresIn: '7d' });
    res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
`);

fs.writeFileSync(path.join(__dirname, 'routes', 'auth.js'), `
const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController');

router.post('/register', controller.register);
router.post('/login', controller.login);

module.exports = router;
`);

const entities = [
  { model: 'Task', route: 'tasks', ctlr: 'taskController' },
  { model: 'Note', route: 'notes', ctlr: 'noteController' },
  { model: 'JournalEntry', route: 'journal', ctlr: 'journalController' },
  { model: 'Event', route: 'events', ctlr: 'eventController' },
];

for (let e of entities) {
  fs.writeFileSync(path.join(__dirname, 'controllers', e.ctlr + '.js'), makeController(e.model));
  fs.writeFileSync(path.join(__dirname, 'routes', e.route + '.js'), makeRoute(e.ctlr));
}

// Special Habits controller
fs.writeFileSync(path.join(__dirname, 'controllers', 'habitController.js'), `
const { Habit, HabitCompletion } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const habits = await Habit.findAll({ where: { userId: req.userData.userId }, order: [['order', 'ASC']] });
    const completions = await HabitCompletion.findAll({ where: { userId: req.userData.userId } });
    res.json({ habits, completions });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.create = async (req, res) => {
  try {
    const item = await Habit.create({ ...req.body, userId: req.userData.userId });
    res.status(201).json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.toggleCompletion = async (req, res) => {
  try {
    const { habitId, date } = req.body;
    const existing = await HabitCompletion.findOne({ where: { habitId, date, userId: req.userData.userId } });
    const habit = await Habit.findOne({ where: { id: habitId, userId: req.userData.userId } });
    
    if (existing) {
      await existing.destroy();
      if(habit) await habit.update({ streak: Math.max(0, habit.streak - 1) });
      res.json({ action: 'removed', id: existing.id });
    } else {
      const comp = await HabitCompletion.create({ habitId, date, userId: req.userData.userId });
      if(habit) {
        const newStreak = habit.streak + 1;
        await habit.update({ streak: newStreak, longestStreak: Math.max(habit.longestStreak, newStreak) });
      }
      res.status(201).json({ action: 'added', completion: comp });
    }
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.delete = async (req, res) => {
  try {
    const item = await Habit.findOne({ where: { id: req.params.id, userId: req.userData.userId } });
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
`);

fs.writeFileSync(path.join(__dirname, 'routes', 'habits.js'), `
const express = require('express');
const router = express.Router();
const controller = require('../controllers/habitController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, controller.getAll);
router.post('/', auth, controller.create);
router.post('/toggle', auth, controller.toggleCompletion);
router.delete('/:id', auth, controller.delete);

module.exports = router;
`);

console.log('Controllers and routes generated');
