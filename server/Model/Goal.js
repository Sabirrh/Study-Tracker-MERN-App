// // jshint esversion:6

// const mongoose = require("mongoose");

// const goalSchema = new mongoose.Schema({
//     userId:{
//         type: mongoose.Schema.Types.ObjectId,
//         ref:"User",
//         required: true
//     },
//     hour:{
//         type: Number,
//         required: true,
//         min: [0, 'Hour must be a positive number']
//     },
//     date:{
//         type: Date,
//         default: Date.now
//     }
// });

// module.exports = mongoose.model("Goal", goalSchema);

// jshint esversion:6
const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    // unique: true // Only one goal per user
  },
  hour: {
    type: Number,
    required: true,
    min: [0, "Hour must be a positive number"]
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Goal", goalSchema);
