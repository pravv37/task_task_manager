const bcrypt =
  require("bcryptjs");

const jwt =
  require("jsonwebtoken");

const User =
  require("../models/User");

// Register
const registerUser =
  async (req, res) => {

    try {

      const {
        name,
        email,
        password
      } = req.body;

      const existingUser =
        await User.findOne({
          email
        });

      if (existingUser) {
        return res.json({
          success: false,
          message:
            "User already exists"
        });
      }

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        );

      const user =
        await User.create({
          name,
          email,
          password:
            hashedPassword
        });

      res.json({
        success: true,
        message:
          "User registered successfully",
        user
      });

    } catch (error) {

      res.json({
        success: false,
        message:
          error.message
      });

    }
  };

// Login
const loginUser =
  async (req, res) => {

    try {

      const {
        email,
        password
      } = req.body;

      const user =
        await User.findOne({
          email
        });

      if (!user) {
        return res.json({
          success: false,
          message:
            "User not found"
        });
      }

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {
        return res.json({
          success: false,
          message:
            "Wrong password"
        });
      }

      const token =
        jwt.sign(
          {
            id: user._id
          },
          process.env.JWT_SECRET,
          {
            expiresIn: "7d"
          }
        );

      res.json({
        success: true,
        message:
          "Login successful",
        token,
        user
      });

    } catch (error) {

      res.json({
        success: false,
        message:
          error.message
      });

    }
  };

module.exports = {
  registerUser,
  loginUser
};