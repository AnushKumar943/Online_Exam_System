const mongoose = require("mongoose");
const examSchema = new mongoose.Schema({
  title: String,
  duration: Number,
  questions: [{
    question: String,
    options: [String],
    correctAnswer: Number
  }]
});
module.exports = mongoose.model("Exam", examSchema);