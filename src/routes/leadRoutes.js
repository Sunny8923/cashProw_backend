const router = require("express").Router();
const leadController = require("../controllers/leadController");
const { protect } = require("../middlewares/authMiddleware");
const { validate } = require("../middlewares/validate");
const {
  createLeadSchema,
  updateLeadStatusSchema,
} = require("../validators/leadValidators");

router.post(
  "/",
  protect,
  validate(createLeadSchema),
  leadController.createLead,
);
router.get("/", protect, leadController.getMyLeads);

router.get("/:id", protect, leadController.getLeadById);

router.patch(
  "/:id/status",
  protect,
  validate(updateLeadStatusSchema),
  leadController.updateLeadStatus,
);

module.exports = router;
