// jshint esversion:6

const express = require("express");
const router = express.Router();
const {
    setGoal,
    getGoal,
    updateGoal,
    deleteGoal,
} = require("../controllers/goalController");
const {protect} = require("../middleware/auth");
// Middleware to check authentication
router.post("/", protect, setGoal); // Set or update a goal
router.get("/", protect, getGoal); // Get the user's goal
router.put("/", protect, updateGoal);
router.delete("/", protect, deleteGoal);

// Export the router
module.exports = router;

