const joi = require("joi");
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  role: String,
});

const UserModel = mongoose.model("users", UserSchema);

const userValidator = joi.object({
  email: joi.string().email().required(),
  password: joi.string().min(8).max(16).required(),
  role: joi.string().required(),
});

module.exports = { UserModel, userValidator };
