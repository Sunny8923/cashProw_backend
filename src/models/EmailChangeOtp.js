const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const EmailChangeOtp = sequelize.define(
  "EmailChangeOtp",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    newEmail: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    otp: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "email_change_otps",
    timestamps: false,
  },
);

module.exports = EmailChangeOtp;
