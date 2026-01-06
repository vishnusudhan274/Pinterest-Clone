const mongoose = require("mongoose");

const PinSchema = new mongoose.Schema({
  title: String,
  image: String,
  user: String
});

module.exports = mongoose.model("Pin", PinSchema);
