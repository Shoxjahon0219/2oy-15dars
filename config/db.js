const mongoose = require("mongoose");

async function connectDb(DB) {
  mongoose
    .connect(DB)
    .then(() => console.log("Connected to Db"))
    .catch((e) => console.log(e.message));
}

module.exports = connectDb;
