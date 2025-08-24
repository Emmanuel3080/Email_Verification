const mongoose = require("mongoose");
const bycrpt = require("bcryptjs");
const generateSixDigitsToken = require("../utils/tokenGenerate");
const userModel = require("../Model/userModel");
const sendEmail = require("../utils/EmailWelcome");
const resendEmail = require("../utils/ResendEmail");
// const dotenv

const deleteAllUser = async (req, res) => {
  try {
    await userModel.deleteMany({});
    return res.status(201).json({
      Message: "All User Deleted SUccessfully",
      Status: "Success",
    });
  } catch (error) {
    console.log(error);
  }
};

const getAllUserHandler = async (req, res) => {
  try {
    const allUser = await userModel.find();
    if (!allUser) {
      res.status(401).json({
        Message: "Users Unable to fetch",
        Status: "Error",
      });
    }
    return res.status(201).json({
      Message: "All Users fetched Successfully",
      Status: "Success",
      No_Of_Users: allUser.length,
      users: allUser,
    });
  } catch (error) {
    console.log(error);
  }
};

const handleUserUpdate = async (req, res) => {
  const { id } = req.params;
  try {
    const updateUser = await userModel.findByIdAndUpdate(
      id,
      { role: "admin" },
      { new: true }
    );
    if (!updateUser) {
      return res.status(401).json({
        Message: "User Not Found",
        Status: "Error",
      });
    }
    return res.status(201).json({
      Message: "User Updated Successfully",
      Status: "Success",
      user: updateUser,
    });
  } catch (error) {
    console.log(error);
  }
};
const signUpHandler = async (req, res) => {
  const { password, name, email } = req.body;
  try {
    //Collect the password and hash it
    const salt = await bycrpt.genSalt(10);
    const hashedPassword = await bycrpt.hash(password, salt);

    //Generate RandomToken
    const verficationToken = generateSixDigitsToken();

    //Generate Expiration Time
    const verificationExpTime = Date.now() + 120000;

    //Email Message

    const emailToUser = await sendEmail(email, name, verficationToken);

    const createUser = await userModel.create({
      ...req.body,
      pasword: hashedPassword,
      verficationToken,
      verificationExpTime,
    });

    const userInfo = {
      id: createUser._id,
      name: createUser.name,
      email: createUser.email,
      profession: createUser.profession,
      role: createUser.role,
      isverified: createUser.isVerified,
    };

    if (!createUser) {
      res.status(401).json({
        Message: "Unable To Create Profile",
        Status: "Error",
      });
    }
    return res.status(201).json({
      Message: "Sign Up Succesful",
      Status: "Sucess",
      userInfo,
      //   verficationToken,
      //   verificationExpTime,
      // createUser,
      emailToUser,
    });
  } catch (error) {
    console.log(error);
  }
};

const verifyToken = async (req, res) => {
  // console.log("lll");

  const { token } = req.params;
  try {
    // Check if the token exists
    const checkToken = await userModel.findOne({ verficationToken: token });
    if (!checkToken) {
      res.status(401).json({
        Message: "Token Doesn't Exists",
        Status: "Error",
      });
    }

    //If the token has expired ; set the token value and verificationExp to null
    const setTokenExpValue = await userModel.findByIdAndUpdate(
      checkToken._id,
      { verficationToken: null, verificationExpTime: null },
      { new: true }
    );

    const tokenInfo = {
      id: setTokenExpValue.id,
      email: setTokenExpValue.email,
      token: setTokenExpValue.verficationToken,
      Exptime: setTokenExpValue.verificationExpTime,
    };
    //Check the expiry time
    if (checkToken.verificationExpTime < Date.now()) {
      return res.status(401).json({
        Message: "Token has expired",
        Status: "Error",
        tokenInfo,   
      });
    }

    await userModel.findByIdAndUpdate(
      checkToken._id,
      { verficationToken: null, verificationExpTime: null, isVerified: true },
      { new: true }
    );

    return res.status(201).json({
      Message: `Dear ${checkToken.name}, your Email has been verified`,
    });
  } catch (error) {
    console.log(error);
  }
};

const generateNewToken = async (req, res) => {
  const { id } = req.params;
  try {
    //Gain access to the User First
    const user = await userModel.findById(id);

    if (!user) {
      return res.status(401).json({
        Message: "User With this Id Not Found",
        Status: "Error",
      });
    }

    //Check if token is stil valid and the expTime is up to date
    if (user.verficationToken && user.verificationExpTime > Date.now()) {
      return res.status(401).json({
        Message: `Valid token Still exists,kindly check your gmail ${user.name} `,
        Status: "Error",
      });
    }

    //If the token has expired :  update the userModel(verificationToken and verificationExp from null)
    //1. Generate a new six digits code
    //2. A new expTime
    //3. Resend Email
    const newVerToken = generateSixDigitsToken();
    const newVerExpTime = Date.now() + 120000;
    const newEmailToUser = resendEmail(user.email, user.name, newVerToken);
    const updateNewToken = await userModel.findByIdAndUpdate(
      user._id,
      { verficationToken: newVerToken, verificationExpTime: newVerExpTime, isVerified : true },
      { new: true }
    );

    if (!updateNewToken) {
      res.status(401).json({
        Message: "New Token Unable to generate",    
        Statuus: "Error",
      });
    }
    return res.status(201).json({
        Message : `Dear ${user.name}, A new verification link has been sent to your Gmail`,
        Status : "Sucessful",
        newEmailToUser,
        updateNewToken
    })
  } catch (error) {
    console.log(error);
  }
};
module.exports = {
  signUpHandler,
  deleteAllUser,
  getAllUserHandler,
  handleUserUpdate,
  verifyToken,
  generateNewToken
};
