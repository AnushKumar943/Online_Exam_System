const mongoose = require("mongoose");
const resultSchema = new mongoose.Schema({
  user: String,
  score: Number,
  total: Number,
  violations: Number,
  submittedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model("Result", resultSchema);