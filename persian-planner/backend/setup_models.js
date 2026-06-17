const fs = require('fs');
const path = require('path');

const modelsContent = {
  'User.js': `
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = sequelize.define('User', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false }
});
module.exports = User;`,
  'Task.js': `
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Task = sequelize.define('Task', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  status: { type: DataTypes.STRING, defaultValue: 'todo' }
});
module.exports = Task;`,
  'Note.js': `
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Note = sequelize.define('Note', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT }
});
module.exports = Note;`,
  'Habit.js': `
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Habit = sequelize.define('Habit', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  icon: { type: DataTypes.STRING },
  color: { type: DataTypes.STRING },
  streak: { type: DataTypes.INTEGER, defaultValue: 0 },
  longestStreak: { type: DataTypes.INTEGER, defaultValue: 0 },
  order: { type: DataTypes.INTEGER, defaultValue: 0 }
});
module.exports = Habit;`,
  'HabitCompletion.js': `
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const HabitCompletion = sequelize.define('HabitCompletion', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  date: { type: DataTypes.STRING, allowNull: false }
});
module.exports = HabitCompletion;`,
  'JournalEntry.js': `
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const JournalEntry = sequelize.define('JournalEntry', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  date: { type: DataTypes.DATE, allowNull: false },
  content: { type: DataTypes.TEXT },
  mood: { type: DataTypes.INTEGER },
  energy: { type: DataTypes.INTEGER }
});
module.exports = JournalEntry;`,
  'Event.js': `
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Event = sequelize.define('Event', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  startDate: { type: DataTypes.DATE, allowNull: false },
  endDate: { type: DataTypes.DATE, allowNull: false },
  color: { type: DataTypes.STRING },
  isAllDay: { type: DataTypes.BOOLEAN, defaultValue: false }
});
module.exports = Event;`,
  'index.js': `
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

module.exports = { sequelize, User, Task, Note, Habit, HabitCompletion, JournalEntry, Event };`
};

for (const [file, content] of Object.entries(modelsContent)) {
  fs.writeFileSync(path.join(__dirname, 'models', file), content);
}
console.log('Models generated');
