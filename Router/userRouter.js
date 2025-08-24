const express = require("express");
const {
  signUpHandler,
  deleteAllUser,
  getAllUserHandler,
  handleUserUpdate,
  verifyToken,
  generateNewToken,
} = require("../Controller/userController");
const checkIsAdmin = require("../Middlewares/isAdmin");
const userRouter = express.Router();

userRouter.get("/users", getAllUserHandler);
userRouter.post("/user/signup", signUpHandler);
userRouter.delete("/user/delete/all", checkIsAdmin, deleteAllUser);
userRouter.patch("/user/update/:id", handleUserUpdate);
userRouter.post("/user/verify-token/:token",verifyToken)
userRouter.post("/user/generate-token/:id", generateNewToken)   

module.exports = userRouter;
