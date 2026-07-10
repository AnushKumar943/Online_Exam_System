const express = require("express");
const Exam = require("../models/Exam");
const Result = require("../models/Result");
const auth = require("../middleware/auth");
const router = express.Router();

router.get("/start", auth, async (req, res) => {
  const exam = await Exam.findOne();
  res.json(exam);
});

router.post("/submit", auth, async (req, res) => {
  const { answers, violations } = req.body;
  const exam = await Exam.findOne();
  let score = 0;
  exam.questions.forEach((q, i) => {
    if (q.correctAnswer === answers[i]) score++;
  });
  await Result.create({
    user: req.user.username,
    score,
    total: exam.questions.length,
    violations
  });
  res.json({ score });
});

module.exports = router;