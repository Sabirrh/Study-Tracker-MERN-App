// middleware/auth.js
const jwt = require("jsonwebtoken");
const User = require("../Model/User");

exports.protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;
//  console.log("Authorization header:", authHeader);
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    //  console.log("No token found or invalid format"); 
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    // console.log("User fetched from DB:", user);  // DEBUG

    if (!user) {
        // console.log("User not found for given token");  // DEBUG
      return res.status(401).json({ message: "Not authorized, user not found" });
    }

    req.user = user; // This is critical
    next();
  } catch (error) {
    console.error("JWT error:", error.message);
    return res.status(401).json({ message: "Token failed" });
  }
};

