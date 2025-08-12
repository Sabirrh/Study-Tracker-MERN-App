const User = require("../Model/User");

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const {
      firstname,
      lastname,
      email,
      goal,
      streak,
      completedHours,
      dailyTarget,
      imageUrl,
    } = user;

    res.json({
      fullname: `${firstname} ${lastname}`,
      email,
      goal,
      streak,
      completedHours,
      dailyTarget,
      imageUrl
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateProfileImage = async (req, res) => {
  try {
    const { imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ message: "Image URL is required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.profileImage = `/uploads/${req.file.filename}`;
    // user.imageUrl = imageUrl;
    await user.save();

    const {
      fullname,
      email,
      goal,
      streak,
      completedHours,
      dailyTarget,
      imageUrl: url,
      createdAt
    } = user;

    res.json({
      fullname,
      email,
      goal,
      streak,
      completedHours,
      dailyTarget,
      imageUrl: url,
      createdAt
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update profile image" });
  }
};
