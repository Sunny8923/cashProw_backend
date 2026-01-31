const nodemailer = require("nodemailer");

async function sendTestMail() {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: "sunnygabru070@gmail.com", // the gmail where you generated app password
      pass: "nytt dnxc jrkm vxuk", // the 16 char app password (no spaces)
    },
  });

  await transporter.sendMail({
    to: "sunnychoudhary8923@gmail.com", // where you want to receive test mail
    subject: "OTP Test Successful",
    text: "Nodemailer setup is working 🎉",
  });

  console.log("Email sent successfully!");
}

sendTestMail().catch(console.error);
