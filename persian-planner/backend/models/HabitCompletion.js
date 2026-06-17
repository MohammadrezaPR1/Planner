
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const HabitCompletion = sequelize.define('HabitCompletion', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  date: { type: DataTypes.STRING, allowNull: false }
});
module.exports = HabitCompletion;