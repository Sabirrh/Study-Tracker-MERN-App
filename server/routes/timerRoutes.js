// jshint esversion:6

const express = require("express");
const router = express.Router();
const { logTime, getDailyLogs} = require("../controllers/timeController");

// Middleware to check authentication
router.post("/log", logTime); // Log time for a user
router.get("/:userId", getDailyLogs); // Get all time logs for a user

// Export the router
module.exports = router;