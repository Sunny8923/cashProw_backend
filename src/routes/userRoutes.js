const router = require("express").Router();
const { protect } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");
const userController = require("../controllers/userController");
const emailController = require("../controllers/emailOtpController");

router.post(
  "/profile-picture",
  protect,
  upload.single("image"), // ✅ field name must be "image"
  userController.uploadProfilePicture,
);

router.post(
  "/change-email/request",
  protect,
  emailController.requestChangeEmail,
);

router.post(
  "/change-email/verify",
  protect,
  emailController.verifyChangeEmailOtp,
);
router.patch("/profile", protect, userController.updateProfile);

module.exports = router;
