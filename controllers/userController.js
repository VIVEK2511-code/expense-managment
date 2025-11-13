import Usermodel from "../models/usermodel.js";

// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "please provide email and password",
      });
    }

    const user = await Usermodel.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "User not found, please register",
      });
    }

    return res.status(200).json({
      message: "User logged in successfully",
      user: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// REGISTER
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await Usermodel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists, please login",
      });
    }

    const newUser = await Usermodel.create({
      name,
      email,
      password,
    });

    return res.status(201).json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};
