const { verify } = require("jsonwebtoken");
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
  },
  password: {
    type: String,
  },
  profession: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: "user",
    enum: ["user", "seller", "admin"],
  },
  verficationToken: {
    type: String,
  },
  verificationExpTime: {
    type: String,
  },
  isVerified : {
    type : Boolean,
    default : false
  }
});


const userModel = mongoose.model("Email-Ver-Ass", userSchema)
module.exports = userModel