require("dotenv").config();
const bcrypt = require("bcryptjs");
const { User, sequelize } = require("../models");

async function seedUser() {
  try {
    await sequelize.authenticate();
    console.log("✅ DB connected");

    const email = "sunny2@test.com";
    const phone = "9999999992";

    const existing = await User.findOne({ where: { email } });

    if (existing) {
      console.log("⚠️ User already exists:", email);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("123456", 10);

    const user = await User.create({
      name: "Sunny2",
      email,
      phone,
      password: hashedPassword,
      points: 0,
      card: "Silver",
      product: "Personal_Loan",
      gender: "Male",
    });

    console.log("✅ Seed user created:", {
      id: user.id,
      email: user.email,
      phone: user.phone,
    });

    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seedUser();
