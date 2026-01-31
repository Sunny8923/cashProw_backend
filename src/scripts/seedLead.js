require("dotenv").config();

const { User, Lead, sequelize } = require("../models");

async function seedLeads() {
  try {
    await sequelize.authenticate();
    console.log("✅ DB connected");

    // find seed user
    const user = await User.findOne({
      where: { email: "sunny2@test.com" },
    });

    if (!user) {
      console.log("❌ Seed user not found. Run seedUser first:");
      console.log("   node src/scripts/seedUser.js");
      process.exit(1);
    }

    // create 2 test leads
    const leadsToCreate = [
      {
        type: "Self",
        name: "Sunny",
        amount: 250000,
        product: "Personal_Loan",
        status: "Approved",
        points: 80,
        referredBy: null,
        contactPhone: null,
        contactEmail: null,
        userId: user.id,
      },
      {
        type: "Referral",
        name: "Rahul",
        amount: 500000,
        product: "Home_Loan",
        status: "In_Process",
        points: 90,
        referredBy: "Sunny",
        contactPhone: "8888888888",
        contactEmail: "rahul@test.com",
        userId: user.id,
      },
    ];

    const created = await Lead.bulkCreate(leadsToCreate);

    console.log("✅ Leads seeded successfully:", created.length);

    process.exit(0);
  } catch (err) {
    console.error("❌ Seed leads failed:", err);
    process.exit(1);
  }
}

seedLeads();
