const { User } = require("../models");

exports.uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image file is required",
      });
    }

    const baseUrl =
      process.env.APP_BASE_URL || `${req.protocol}://${req.get("host")}`;
    const profileImageUrl = `${baseUrl}/uploads/profiles/${req.file.filename}`;

    await User.update({ profileImageUrl }, { where: { id: req.user.id } });

    return res.status(200).json({
      success: true,
      message: "Profile picture uploaded ✅",
      data: {
        profileImageUrl,
      },
    });
  } catch (error) {
    console.error("UPLOAD PROFILE ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { address, occupation, salary } = req.body;
    const userId = req.user.id;

    const updateData = {};

    if (address !== undefined) updateData.address = address;
    if (occupation !== undefined) updateData.occupation = occupation;
    if (salary !== undefined) updateData.salary = salary;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        message: "No fields provided to update",
      });
    }

    await User.update(updateData, {
      where: { id: userId },
    });

    return res.json({
      message: "Profile updated successfully ✅",
    });
  } catch (error) {
    console.error("UPDATE PROFILE ERROR:", error);

    // ENUM error (occupation)
    if (error.name === "SequelizeDatabaseError") {
      return res.status(400).json({
        message: "Invalid occupation value",
      });
    }

    return res.status(500).json({
      message: "Server error",
    });
  }
};
