const mongoose = require("mongoose");
const joi = require("joi");

const ProductSchema = new mongoose.Schema({
  name: String,
  price: {
    type: Number,
    min: 0,
  },
  count: {
    type: Number,
    min: 0,
  },
});

const Product = mongoose.model("product", ProductSchema);

const productValidator = joi.object({
  name: joi.string().required(),
  price: joi.number().min(0).required(),
  count: joi.number().min(0).required(),
});

module.exports = { Product, productValidator };
