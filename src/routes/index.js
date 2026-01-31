const router = require("express").Router();

const authRoutes = require("./authRoutes");
const leadRoutes = require("./leadRoutes");
const userRoutes = require("./userRoutes"); // ✅ add

router.get("/health", (req, res) => {
  res.json({ status: "ok", message: "API working ✅" });
});

router.use("/auth", authRoutes);
router.use("/leads", leadRoutes);
router.use("/users", userRoutes); // ✅ add

module.exports = router;
