const blacklistedTokenModel = require("../Model/BlacklistedToken");
const userModel = require("../Model/userModel");

const checkIsAdmin = async (req, res, next) => {
  let token;
  try {
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }
    if (!token) {
      return res.status(401).json({
        Message: "Token Not Provided",
        Status: "Error",
      });
    }
    //Check if the token hasn't been blacklisted
    const tokenModel = await blacklistedTokenModel.findOne({
      blacklistedToken: token,
    });

    if (tokenModel) {
      return res.status(401).json({
        Message: "Token has been Blacklisted",
        Status: "Error",
      });
    }

    //verify token
    const verifyToken = await userModel.findOne({ verficationToken: token });    
    if (!verifyToken) {
      return res.status(401).json({
        Message: "Token doesn't exists",
        Status: "Error",
      });
    }

    if (verifyToken.role !== "admin") {
       res.status(401).json({
        Message: "You're Not authorized to perform this  operation, You no be adminn",
        Status: "Error",
      });
    }

    next()
  } catch (error) {
    console.log(error);
  }
};

module.exports = checkIsAdmin