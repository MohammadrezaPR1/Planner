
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
module.exports = Habit;