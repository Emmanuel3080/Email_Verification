const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const mongoDbUri = process.env.mongoDbKey;

const dbConnection = async () => {
  console.log("Connecting to Database...");
  try {
    const connect = await mongoose.connect(mongoDbUri);
    if (connect) {     
      console.log("Mongodb Connected Successfully✅👩🏾‍💻");
    }
  } catch (error) {
    console.log(error);
  }
};


module.exports = dbConnection