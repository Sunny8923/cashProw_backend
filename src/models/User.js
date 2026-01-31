const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },

    phone: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: true,
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    address: {
      type: DataTypes.STRING,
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
      allowNull: true,
    },

    card: {
      type: DataTypes.ENUM("Silver", "Gold", "Vip"),
      allowNull: true,
    },

    points: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    dob: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    gender: {
      type: DataTypes.ENUM("Male", "Female"),
      allowNull: false,
    },

    profileImageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    occupation: {
      type: DataTypes.ENUM(
        "Salaried",
        "Business",
        "Self_Employed",
        "Student",
        "Retired",
        "Other",
      ),
      allowNull: true,
    },

    salary: {
      type: DataTypes.FLOAT, // or INTEGER if you want
      allowNull: true,
    },
  },
  {
    tableName: "users",
    timestamps: true, // createdAt + updatedAt
  },
);

module.exports = User;
