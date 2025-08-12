// jshint esversion:6

const Time = require("../Model/Timer");

// Start a new timer
exports.logTime = async (req, res) => {
    const { userId, duration, date } = req.body;
    try {
        const entry = new Time({
            userId,
            duration,
            date
        });
        await entry.save();
        // 2. Update user's progress
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Update completedHours
        user.completedHours += duration;

        const logDate = date || new Date().toISOString().split("T")[0]; // fallback to today

        // Update completedLog
        const existingLogIndex = user.completedLog.findIndex(log => log.date === logDate);

        if (existingLogIndex !== -1) {
            user.completedLog[existingLogIndex].hours += duration;
        } else {
            user.completedLog.push({ date: logDate, hours: duration });
        }

        await user.save();
        message: "Time logged and user progress updated",
            entry,
            completedHours: user.completedHours,
                completedLog: user.completedLog,
                    res.status(201).json({ message: "Time logged successfully", entry });
    } catch (err) {
        return res.status(500).json({ message: "Error logging time", error: err.message });
    }
};


// Get all time entries for a user

exports.getDailyLogs = async (req, res) => {
    const { userId } = req.params;
    try {
        const logs = await Time.find({ userId }).sort({ date: -1 });
        if (!logs || logs.length === 0) {
            return res.status(404).json({ message: "No logs found for this user" });
        }
        res.json(logs);
    } catch (err) {
        return res.status(500).json({ message: "Error fetching logs", error: err.message });
    }
}

