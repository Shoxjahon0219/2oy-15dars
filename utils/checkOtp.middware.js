const { totp } = require("otplib");
require("dotenv").config();

function CheckOtp(otptoken, email) {
  const verify = totp.check(otptoken, email + process.env.SECRETKEY);
  return verify;
}

module.exports = CheckOtp;
