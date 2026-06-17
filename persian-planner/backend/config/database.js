
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize("planner_db", "mohammadreza", "Rcf!NtmUy*skymfd", {
  host: "localhost",
  dialect: "mysql",
  logging: false
});

module.exports = sequelize;
