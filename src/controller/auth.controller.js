const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

/**
 * - User Register controller
 * - POST api/auth/register
 */

const userRegister = async (req, res) => {
  const { email, name, password } = req.body;

  isAlreadyExist = await userModel.findOne({
    email: email,
  });

  if (isAlreadyExist) {
    return res.status(422).json({
      message: "user already exist with this email",
      status: "failed",
    });
  }

  const user = await userModel.create({
    email,
    name,
    password,
  });

  if (!user) {
    throw new Error("Error while creating a new User");
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.cookie("token", token);

  res.status(201).json({
    message: "ok",
    user: { id: user._id, email: user.email, name: user.name },
  });
};

/**
 * - User Login controller
 * - POST api/auth/login
 */
// const userLogin = async (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({
//       message: "failed",
//       error: "Email or Password required",
//     });
//   }

//   const user = await userModel.findOne({
//     email: email,
//   });

//   if (!user) {
//     res.status(404).json("User not found for this email");
//   }

//   const checkPass = await user.comparePassword(password);
//   if (!checkPass) {
//     return res.status(401).json("Incorrect Password");
//   }

//   const token = await jwt.sign({u: user._idserId}, process.env.JWT_SECRET, {expiresIn:"1d"})

//   cookie.set("token", token)

//   res.status(201).json({
//     message: "ok",
//     user: { id: user._id, email: user.email, name: user.name },
//   })
// };

const userLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "failed",
      error: "Email or Password required",
    });
  }

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    return res.status(404).json("User not found for this email");
  }

  const checkPass = await user.comparePassword(password);
  if (!checkPass) {
    return res.status(401).json("Incorrect Password");
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.cookie("token", token);

  return res.status(200).json({
    message: "ok",
    user: { id: user._id, email: user.email, name: user.name },
    token: token,
  });
};

module.exports = {
  userRegister,
  userLogin,
};
