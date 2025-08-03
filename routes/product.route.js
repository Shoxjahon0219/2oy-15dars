const express = require("express");
const { Product, productValidator } = require("../models/product.module");
const role = require("../middlewares/role.middleware");


const route = express.Router();

function CheckValid(req, res, next) {
  let { error } = productValidator.validate(req.body);
  if (error) {
    return res.json({ message: error.details[0].message });
  }
  next();
}

route.get("/", async (req, res) => {
  let { page = 1, take = 4, price, count } = req.query;
  let skip = (+page - 1) * take;
  let filter = {};
  if (price) filter.price = +price;
  if (count) filter.count = +count;

  try {
    let prods = await Product.find(filter)
      .skip(skip)
      .limit(take)
    res.json(prods);
  } catch (e) {
    res.json({ message: e.message });
  }
});

route.post("/", role(["OWNER"]), CheckValid, async (req, res) => {
  try {
    let newPrd = new Product(req.body);
    await newPrd.save();
    res.status(201).send(newPrd);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

route.patch("/:id", role(["OWNER", "ADMIN"]), CheckValid, async (req, res) => {
  let body = req.body;
  let id = req.params.id;
  try {
    let upd = await Product.findByIdAndUpdate(id, body, { new: true });
    res.json(upd);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

route.delete("/:id", role(["OWNER"]), async (req, res) => {
  let id = req.params.id;
  try {
    let del = await Product.findByIdAndDelete(id);
    res.json(del);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

module.exports = route;
