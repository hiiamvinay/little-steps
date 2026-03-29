const Auth = require("../models/authModel");
const { sendOTPEmail } = require("../services/emailService");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
dotenv.config();
const saltRounds = 10;
const jwt = require("jsonwebtoken");  

const JWT_SECRET = process.env.JWT_SECRET;


const temp_data ={}
const temp_data1 = {}

exports.signup = async (req, res) => {
  try {
    
    if (!req.body.password || !req.body.email || !req.body.name) {
        return res.status(400).json({ message: "All fields are required" });
        }
    else {
          const otp = await sendOTPEmail(req.body.email);
          if (!otp) {
            return res.status(500).json({ message: "Failed to send OTP" });
          }
          const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);
    
          temp_data[req.body.email] = {
          name: req.body.name,
          password: hashedPassword,
          otp: otp
            };
        res.status(200).json({ message: "OTP sent to email" });
    } } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

exports.otp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) {
            return res.status(400).json({ message: "Email and OTP are required" });
        }
        else if (!temp_data[email]) {
            return res.status(400).json({ message: "No OTP request found for this email" });
        }
        else if (String(temp_data[email].otp) !== String(otp)) {
            return res.status(400).json({ message: "Invalid OTP" });
        }
        else {
            const newUser = new Auth({
                name: temp_data[email].name,
                email: email,
                password: temp_data[email].password
            });
            await newUser.save();
            delete temp_data[email]; // Clear temp data after successful signup
            res.status(201).json({ message: "User registered successfully" });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await Auth.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ email: user.email }, JWT_SECRET, { expiresIn: "1h" });
    return res.status(200).json({ token });

    
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

exports.logout = async (req, res) => {
  return res.status(200).json({ message: "Logout successful" });
};


exports.forgotPassword = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await Auth.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const otp = await sendOTPEmail(email);
    if (!otp) {
      return res.status(500).json({ message: "Failed to send OTP" });
    }

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    temp_data1[email] = {
      password: hashedPassword,
      otp: otp,
    };

    return res.status(200).json({ message: "OTP sent to email" });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};


exports.resetPassword = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    if (!temp_data1[email]) {
      return res.status(400).json({ message: "No OTP request found for this email" });
    }

    if (String(temp_data1[email].otp) !== String(otp)) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    const user = await Auth.findOne({ email });
    if (!user) {
      delete temp_data1[email];
      return res.status(400).json({ message: "User not found" });
    }

    user.password = temp_data1[email].password;
    await user.save();
    delete temp_data1[email];

    return res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};
exports.delete = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await Auth.findOneAndDelete({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
}

exports.verifyForgotPasswordOtp = exports.resetPassword;
