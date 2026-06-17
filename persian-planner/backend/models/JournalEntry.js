
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const JournalEntry = sequelize.define('JournalEntry', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  date: { type: DataTypes.DATE, allowNull: false },
  content: { type: DataTypes.TEXT },
  mood: { type: DataTypes.INTEGER },
  energy: { type: DataTypes.INTEGER }
});
module.exports = JournalEntry;