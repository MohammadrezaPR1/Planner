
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
module.exports = Event;