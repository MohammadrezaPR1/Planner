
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
