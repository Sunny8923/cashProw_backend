const router = require("express").Router();
const { ca } = require("zod/locales");
const authController = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const { validate } = require("../middlewares/validate");
const { loginSchema } = require("../validators/authValidators");

router.post("/login", validate(loginSchema), authController.login);

router.get("/me", protect, authController.me);

router.post("/logout", protect, authController.logout);

module.exports = router;
