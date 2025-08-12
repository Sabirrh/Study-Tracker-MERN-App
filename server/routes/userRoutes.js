const express = require("express");
const { getUserProfile, updateProfileImage } = require("../controllers/userController");
const {protect} = require("../middleware/auth");
const upload = require("../middleware/uploadMiddleware");
const router = express.Router();

router.get("/profile", protect, getUserProfile);
router.put("/profile/image", protect, upload.single("image"), updateProfileImage);
router.put("/profile", protect, updateProfileImage);
module.exports = router;