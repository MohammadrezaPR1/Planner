
const sequelize = require('../config/database');
const User = require('./User');
const Task = require('./Task');
const Note = require('./Note');
const Habit = require('./Habit');
const HabitCompletion = require('./HabitCompletion');
const JournalEntry = require('./JournalEntry');
const Event = require('./Event');

User.hasMany(Task, { foreignKey: 'userId', onDelete: 'CASCADE' }); Task.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Note, { foreignKey: 'userId', onDelete: 'CASCADE' }); Note.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Habit, { foreignKey: 'userId', onDelete: 'CASCADE' }); Habit.belongsTo(User, { foreignKey: 'userId' });
Habit.hasMany(HabitCompletion, { foreignKey: 'habitId', onDelete: 'CASCADE' }); HabitCompletion.belongsTo(Habit, { foreignKey: 'habitId' });
User.hasMany(HabitCompletion, { foreignKey: 'userId', onDelete: 'CASCADE' }); HabitCompletion.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(JournalEntry, { foreignKey: 'userId', onDelete: 'CASCADE' }); JournalEntry.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Event, { foreignKey: 'userId', onDelete: 'CASCADE' }); Event.belongsTo(User, { foreignKey: 'userId' });

module.exports = { sequelize, User, Task, Note, Habit, HabitCompletion, JournalEntry, Event };