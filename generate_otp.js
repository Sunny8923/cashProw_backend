function generateOtp() {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

  return { otp, expiresAt };
}

const data = generateOtp();

console.log("OTP:", data.otp);
console.log("Expires at:", data.expiresAt);
