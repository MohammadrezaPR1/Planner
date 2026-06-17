
const { JournalEntry } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const items = await JournalEntry.findAll({ where: { userId: req.userData.userId } });
    res.json(items);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.create = async (req, res) => {
  try {
    const item = await JournalEntry.create({ ...req.body, userId: req.userData.userId });
    res.status(201).json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.update = async (req, res) => {
  try {
    const item = await JournalEntry.findOne({ where: { id: req.params.id, userId: req.userData.userId } });
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.update(req.body);
    res.json(item);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.delete = async (req, res) => {
  try {
    const item = await JournalEntry.findOne({ where: { id: req.params.id, userId: req.userData.userId } });
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
