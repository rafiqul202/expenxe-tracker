import validator from "validator"
import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// jwt token secret;
const JWT_SECRET = "my_jwt_secret_here";
const TOKEN_EXPIRES = "24h"

// create token .
const creteToken = (userId) => {
  jwt.sign({id:userId},JWT_SECRET,{expiresIn:TOKEN_EXPIRES})
}


//register the user .
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name && !email && !password) {
    return res.status(400).json({
      success: false,
      message: "Register the user all field are required"
    })
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "register the user email invalided"
    })
  }
  if (password.length < 8) {
    return res.status(400).json({
      success: false,
      message: "register user password must be at list 8 correcter long"
    })
  }
  try {
    if (await userModel.findOne({ email })) {
      return res.status(409).json({
        success: false,
        message: 'user already exist!'
      })
    }
    const hasPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({ name, email, password: hasPassword });
    const token = creteToken(user._id);
    res.status(201).json({
      success: true,
      message: "user register add successfully",
      token,
      user: { id: user._id, name: user.name, email: user.email }
    })
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: false,
      message: "register user add server error"
    })
  }
};

// Login the user .
export async function loginUser (req, res) {
  const { email, password } = req.body;
  if (!email && !password) {
    return res.status(400).json({
      success: false,
      message:"Login user email and password required!"
    })
  }
  try {
    
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        status: false,
        message: "User email not found"
      });
    };
    const comparePassword = await bcrypt.compare(password,user.password)
    if (!comparePassword) {
      return res.status(401).json({
        status: false,
        message: "Invalid email and password"
      });
    }
    const token = creteToken(user._id);
    res.json({
      success: true,
      message: "user sign-in successful",
      token,
      user: {
        id: user._id,
        name:user.name,
        email:user.email
      }
    })

  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: false,
      message:"Login uer add server error"
    })
  }
};

// get login user details.

export async function getCurrentUser(req, res) {
  try {
    
  } catch (error) {
    
  }
}