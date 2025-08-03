const express = require("express");
require("dotenv").config();

const connectDb = require("./config/db");

const UserRoute = require("./routes/user.route");
const ProductRoute = require("./routes/product.route");

const app = express();
connectDb(process.env.MONGODB);

app.use(express.json());

app.use("/users", UserRoute);
app.use("/products", ProductRoute);

app.listen(process.env.PORT, () =>
  console.log(`Server Started on ${process.env.PORT} port`)
);
