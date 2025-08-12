const mongoose = require("mongoose");


const timerSchema = new mongoose.Schema({
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    duration: {
        type: Number,
        default: 0
    },
    date:{
        type: Date,
        default:Date.now
    }
});

module.exports = mongoose.model("Timer",timerSchema);