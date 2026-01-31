const { Lead } = require("../models");

// ✅ POST /api/leads
exports.createLead = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      type,
      name,
      referredBy,
      amount,
      product,
      status,
      loginDate,
      statusDate,
      points,
      contactPhone,
      contactEmail,
      location,
    } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Lead name is required" });
    }

    if (!product) {
      return res.status(400).json({ message: "product is required" });
    }

    if (!contactPhone) {
      return res.status(400).json({ message: "contactPhone is required" });
    }

    if (!location) {
      return res.status(400).json({ message: "location is required" });
    }

    const lead = await Lead.create({
      type: type || "Self",
      name,
      referredBy: referredBy || null,
      amount: amount ?? null,
      product,
      status: status || "New",
      loginDate: loginDate || undefined,
      statusDate: statusDate || undefined,
      points: points ?? 0,
      location,
      contactPhone,
      contactEmail: contactEmail || null,
      userId,
    });

    return res.status(201).json({
      success: true,
      message: "Lead created ✅",
      data: lead,
    });
  } catch (error) {
    console.error("CREATE LEAD ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ GET /api/leads?status=New&type=Self&product=Personal_Loan
exports.getMyLeads = async (req, res) => {
  try {
    const userId = req.user.id;

    const { status, type, product } = req.query;

    const where = { userId };

    if (status) where.status = status;
    if (type) where.type = type;
    if (product) where.product = product;

    const leads = await Lead.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      message: "Leads fetched ✅",
      data: leads,
    });
  } catch (error) {
    console.error("GET LEADS ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ✅ GET /api/leads/:id
exports.getLeadById = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const lead = await Lead.findOne({
      where: { id, userId }, // security: only own leads
    });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Lead fetched ✅",
      data: lead,
    });
  } catch (error) {
    console.error("GET LEAD BY ID ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ✅ PATCH /api/leads/:id/status
exports.updateLeadStatus = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "status is required",
      });
    }

    const lead = await Lead.findOne({
      where: { id, userId },
    });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    lead.status = status;
    lead.statusDate = new Date(); // ✅ important (matches your Prisma schema logic)

    await lead.save();

    return res.status(200).json({
      success: true,
      message: "Lead status updated ✅",
      data: lead,
    });
  } catch (error) {
    console.error("UPDATE STATUS ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
