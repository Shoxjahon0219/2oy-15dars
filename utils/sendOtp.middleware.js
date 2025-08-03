const { totp } = require("otplib");
const nodemailer = require("nodemailer");
totp.options = { step: 120 };
require("dotenv").config();

const emailTransporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAILPASS,
  },
});

async function SendOtp(email) {
  const otp = totp.generate(email + process.env.SECRETKEY);
  try {
    await emailTransporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Verification ",
      text: `your otp code ${otp}`,
    });
    return { success: true, message: "OTP sended" };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

module.exports = SendOtp;
