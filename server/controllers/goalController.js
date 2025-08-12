// // jshint esversion: 6

// const Goal = require("../Model/Goal")

// exports.setGoal = async (req, res) => {
//   const userId = req.user.id; // or however you're storing it
//   // const { dailyGoal: hours } = req.body;
//   const { hour } = req.body;

//   try {
//     const goal = await Goal.findOneAndUpdate(
//       { userId },
//       { hour },
//       { new: true, upsert: true }
//     );
//     res.json(goal);
//   } catch (err) {
//     return res.status(500).json({ message: "Error setting goal", error: err.message });
//   }
// };


// // Get the user's goal
// exports.getGoal = async (req, res) => {
//     const {userId} = req.params;
//     try{
//         const goal = await Goal.findOne({userId});
//         if(!goal){
//             return res.status(400).json({"message": "Goal not found"});
//         };
//         res.json(goal);
//     }catch(err){
//         return res.status(500).json({"message": "Error fetching goal", "error": err.message});
//     }
// };
// exports.updateGoal = async (req, res) => {
//   const { id } = req.params;
//   const { hours } = req.body;

//   try {
//     const updatedGoal = await Goal.findByIdAndUpdate(
//       id,
//       { hours },
//       { new: true }
//     );

//     if (!updatedGoal) {
//       return res.status(404).json({ message: "Goal not found" });
//     }

//     res.json(updatedGoal);
//   } catch (err) {
//     res.status(500).json({ message: "Error updating goal", error: err.message });
//   }
// };

// // Delete goal by goal ID
// exports.deleteGoal = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const deletedGoal = await Goal.findByIdAndDelete(id);
//     if (!deletedGoal) {
//       return res.status(404).json({ message: "Goal not found" });
//     }
//     res.json({ message: "Goal deleted", goal: deletedGoal });
//   } catch (err) {
//     res.status(500).json({ message: "Error deleting goal", error: err.message });
//   }
// };


// jshint esversion:6
const Goal = require("../Model/Goal");

exports.setGoal = async (req, res) => {
  const userId = req.user._id; // get user id from auth middleware
  const { hour } = req.body;

  if (typeof hour !== "number" || hour <= 0) {
    return res.status(400).json({ message: "Hour must be a positive number" });
  }

  try {
    const goal = await Goal.findOneAndUpdate(
      { userId },
      { hour, date: new Date() },
      { new: true, upsert: true }
    );
    res.json(goal);
  } catch (err) {
    return res.status(500).json({ message: "Error setting goal", error: err.message });
  }
};

exports.getGoal = async (req, res) => {
  console.log("User in getGoal:", req.user);
  const userId = req.user?._id || req.params.userId;
  if (!userId) {
    console.log("No userId found in request");
    return res.status(400).json({ message: "User ID is required" });
  }
  try {
    const goal = await Goal.findOne({ userId });
    if (!goal) {
      console.log("Goal not found for user:", userId);
      return res.status(404).json({ message: "Goal not found" });
    }
    res.json(goal);
  } catch (err) {
    return res.status(500).json({ message: "Error fetching goal", error: err.message });
  }
};

exports.updateGoal = async (req, res) => {
  const userId = req.user._id;
  const { hour } = req.body;

  if (typeof hour !== "number" || hour <= 0) {
    return res.status(400).json({ message: "Hour must be a positive number" });
  }

  try {
    let updatedGoal = await Goal.findOne({ userId });

    if (!updatedGoal) {
      // Create new goal if it doesn't exist
      updatedGoal = new Goal({ userId, hour, date: new Date() });
      await updatedGoal.save();
    } else {
      // Update existing goal
      updatedGoal.hour = hour;
      updatedGoal.date = new Date();
      await updatedGoal.save();
    }

    res.json(updatedGoal);
  } catch (err) {
    res.status(500).json({ message: "Error updating goal", error: err.message });
  }
};


exports.deleteGoal = async (req, res) => {
  const userId = req.user._id;

  try {
    const deletedGoal = await Goal.findOneAndDelete({ userId });
    if (!deletedGoal) {
      return res.status(404).json({ message: "Goal not found" });
    }
    res.json({ message: "Goal deleted", goal: deletedGoal });
  } catch (err) {
    res.status(500).json({ message: "Error deleting goal", error: err.message });
  }
};
