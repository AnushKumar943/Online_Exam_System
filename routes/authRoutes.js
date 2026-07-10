const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.post("/register", async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);
  await User.create({
    username: req.body.username,
    password: hash
  });
  res.send("Registered");
});

router.post("/login", async (req, res) => {
  const user = await User.findOne({
    username: req.body.username
  });

  if (!user) return res.status(401).send("Invalid user");

  const valid = await bcrypt.compare(
    req.body.password,
    user.password
  );

  if (!valid) return res.status(401).send("Invalid password");

  const token = jwt.sign(
    { username: user.username },
    process.env.JWT_SECRET
  );

  res.json({ token });
});

module.exports = router;
