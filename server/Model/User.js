const express = require('express');
const mongoose = require('mongoose');

const User = new mongoose.Schema({
  fullname: {
    firstname: {
      type: String,
      required: true,
      minlength: [3, 'First name must be 3 characters or longer'],
    },
    lastname: {
      type: String,
      minlength: [3, 'Last name must be 3 characters or longer'],
    },
  },
    email: {
        type: String,
        required: true,
        unique: true,
        minlength: [5, 'Email must be 5 characters or longer'],
    },
    password: {
        type: String,
        required: true,
        select: false, // Used for selection process where password should not be included
        minlength: [7, 'Password must be 7 characters or longer'],
    },
    streak:{
      type:Number,
      default:0
    },
    completedHours:{
      type:Number,
      default:0
    },
    dailyTarget:{
      type:Number,
      default:0
    },
    profileImage:{
      type:String,
      default:""
    },
    completedLog: [
  {
    date: {
      type: String,
      required: true,
    },
    hours: {
      type: Number,
      required: true,
    },
  },
],
},{timestamps:true});

// Creating method for generating token and for password authentication
User.methods.generateAuthToken = function() {
    const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET, {
        expiresIn: '1h',
    });

    return token;
};

User.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};
User.statics.hashPassword = async function(password) {
    return await bcrypt.hash(password, 10);
};
module.exports = mongoose.model("users", User);