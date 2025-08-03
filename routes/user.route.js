const express = require("express");
const { UserModel, userValidator } = require("../models/user.module");
const bcrypt = require("bcrypt");
require("dotenv").config();
const jwt = require("jsonwebtoken");

const SendOtp = require("../utils/sendOtp.middleware");
const CheckOtp = require("../utils/checkOtp.middware");
const role = require("../middlewares/role.middleware");

const api = express.Router();

function CheckValid(req, res, next) {
  let { error } = userValidator.validate(req.body);
  if (error) {
    return res.json({ message: error.details[0].message });
  }
  next();
}

api.post("/send-otp", async (req, res) => {
  const { email } = req.body;

  const sended = await SendOtp(email);
  if (sended.success) {
    res.json({ message: `Otp sent to ${email}` });
  } else {
    res.status(400).json({ message: "Email is wrong" });
  }
});

api.post("/verify-otp", async (req, res) => {
  const { otp, email } = req.body;

  const chekced = CheckOtp(otp, email);
  if (chekced) {
    res.json({ message: `Otp is correct` });
  } else {
    res.status(400).json({ message: `Otp is wrong, try again later` });
  }
});

api.post("/", CheckValid, async (req, res) => {
  let { email, password, role } = req.body;

  try {
    let user = await UserModel.findOne({ email: email });
    if (user) {
      return res
        .status(400)
        .json({ message: "User with this email already exists" });
    }
    const hash = bcrypt.hashSync(password, 10);
    const newUser = new UserModel({ email: email, password: hash, role });
    await newUser.save();
    res.json(newUser);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

api.post("/login", async (req, res) => {
  let { email, password } = req.body;
  try {
    const user = await UserModel.findOne({ email });

    if (!user) {
      return res
        .status(404)
        .json({ message: "User with this email not exists" });
    }
    const compare = bcrypt.compareSync(password, user.password);
    if (!compare) {
      return res.status(400).json({ message: "Incoreect password" });
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.SECRETKEY,
      {
        expiresIn: "1h",
      }
    );

    res.json({ token });
  } catch (e) {
    console.log(e.message);

    res.status(400).json({ message: e.message });
  }
});

api.get("/", async (req, res) => {
  let data = await UserModel.find();
  res.json(data);
});

api.patch("/:id", role(["OWNER", "ADMIN"]), CheckValid, async (req, res) => {
  let body = req.body;
  let id = req.params.id;
  try {
    let find = await UserModel.findById(id);
    if (!find) {
      return res.status(404).json("Not found");
    }
    let upd = await UserModel.findByIdAndUpdate(id, body, { new: true });
    res.json(upd);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

api.delete("/:id", role(["OWNER"]), async (req, res) => {
  let id = req.params.id;
  try {
    let find = await UserModel.findById(id);
    if (!find) {
      return res.status(404).json("Not found");
    }
    let del = await UserModel.findByIdAndDelete(id);
    res.json(del);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

module.exports = api;
