const sequelize = require("../config/db");

const User = require("./User");
const Lead = require("./Lead");
const EmailChangeOtp = require("./EmailChangeOtp");

// Relations
User.hasMany(Lead, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});

Lead.belongsTo(User, {
  foreignKey: "userId",
});

// Email OTP relations (optional but clean)
User.hasMany(EmailChangeOtp, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});

EmailChangeOtp.belongsTo(User, {
  foreignKey: "userId",
});

module.exports = {
  sequelize,
  User,
  Lead,
  EmailChangeOtp,
};
