// jshint esversion:6

const express = require("express");
const router = express.Router();
const { register, login} = require("../controllers/authController");
const User = require("../Model/User");
// Register route
router.post("/register", register);
router.post("/login", login);


// Export the router
module.exports = router;