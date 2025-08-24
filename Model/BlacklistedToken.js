const mongoose = require("mongoose");

const blacklistedSchema = new mongoose.Schema({
  blacklistedToken: {
    type: String,
    required: true,
  },
});

const blacklistedTokenModel = mongoose.model("BlackListedEmailVer", blacklistedSchema)
module.exports = blacklistedTokenModel