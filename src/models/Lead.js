const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Lead = sequelize.define(
  "Lead",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    type: {
      type: DataTypes.ENUM("Self", "Referral"),
      allowNull: false,
      defaultValue: "Self",
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    referredBy: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    amount: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },

    product: {
      type: DataTypes.ENUM(
        "Personal_Loan",
        "Business_Loan",
        "Home_Loan",
        "Property_Loan",
        "Overdraft_Limit",
        "New_Car_Loan",
        "Used_Car_Loan",
        "Machinery_Loan",
        "Education_Loan",
        "Credit_Card",
      ),
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM(
        "New",
        "In_Process",
        "Approved",
        "Rejected",
        "Disbursed",
      ),
      allowNull: false,
      defaultValue: "New",
    },

    loginDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },

    statusDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },

    points: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    contactPhone: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    contactEmail: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    tableName: "leads",
    timestamps: true,
  },
);

module.exports = Lead;
