const models = require("../models");
console.log("MODELS:", Object.keys(models));
console.log(Object.keys(require("../models")));

const { User, EmailChangeOtp } = require("../models");

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

exports.requestChangeEmail = async (req, res) => {
  try {
    const { newEmail } = req.body;
    const userId = req.user.id;

    if (!newEmail)
      return res.status(400).json({ message: "New email required" });

    // check email not already used
    const exists = await User.findOne({ where: { email: newEmail } });
    if (exists)
      return res.status(400).json({ message: "Email already in use" });

    // generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // delete old OTP if any
    await EmailChangeOtp.destroy({ where: { userId } });

    // save new OTP
    await EmailChangeOtp.create({
      userId,
      newEmail,
      otp,
      expiresAt,
    });

    // send mail
    await transporter.sendMail({
      to: newEmail,
      subject: "OTP to change your email",
      text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
    });

    res.json({ message: "OTP sent to new email" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

exports.verifyChangeEmailOtp = async (req, res) => {
  try {
    const { newEmail, otp } = req.body;
    const userId = req.user.id;

    if (!newEmail || !otp) {
      return res.status(400).json({
        message: "newEmail and otp are required",
      });
    }

    // Find OTP record
    const record = await EmailChangeOtp.findOne({
      where: {
        userId,
        newEmail,
        otp,
      },
    });

    if (!record) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    // Check expiry
    if (new Date() > record.expiresAt) {
      await EmailChangeOtp.destroy({ where: { id: record.id } });

      return res.status(400).json({
        message: "OTP expired",
      });
    }

    // Update user email
    await User.update({ email: newEmail }, { where: { id: userId } });

    // Delete OTP after success
    await EmailChangeOtp.destroy({ where: { id: record.id } });

    return res.json({
      message: "Email updated successfully ✅",
    });
  } catch (error) {
    console.error("VERIFY OTP ERROR:", error);
    return res.status(500).json({
      message: "Server error",
    });
  }
};
