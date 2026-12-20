const User = require("../models/user.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_KEY = process.env.JWT_KEY;

module.exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  //Validate user input
  if (!name || !email || !password) {
    return res.status(400).send("All fields are required");
  }
  //Check if user already exists
  let existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).send("User Already Exists. Please Login");
  }
  //Hash password and create user
  const hashedPass = await bcrypt.hash(password, 10);
  let newUser = new User({ name, email, password: hashedPass });
  await newUser.save();
  //Send success response
  res.status(201).send({
    message: "User Registered Successfully",
    user: { id: newUser._id, name: newUser.name, email: newUser.email },
  });
};

module.exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).send("All fields are required");
  }

  const user = await User.findOne({ email });
  if (!user) return res.status(401).send("Invalid Email");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).send("Invalid Password");

  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    JWT_KEY,
    { expiresIn: "7h" }
  );

  res.status(200).json({
    success: true,
    token,
    message: "Login Successful",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      address: user.address,
      cart: user.cart,
      wishlist: user.wishlist,
      createdAt: user.createdAt,
    },
  });
};

module.exports.logout = async (req, res) => {
  res.status(200).json({ success: true, message: "Logout successful" });
};

module.exports.getMe = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json({ user });
};

module.exports.updateMe = async (req, res) => {
  const { name, phone, address } = req.body;

  const trimmedName = typeof name === "string" ? name.trim() : "";
  if (!trimmedName) {
    return res.status(400).json({ message: "Name is required" });
  }
  if (trimmedName.length < 2 || trimmedName.length > 80) {
    return res
      .status(400)
      .json({ message: "Name must be between 2 and 80 characters" });
  }

  const updates = { name: trimmedName };

  if (phone !== undefined) {
    const trimmedPhone = typeof phone === "string" ? phone.trim() : "";
    if (trimmedPhone && !/^[+]?[\d\s()-]{7,20}$/.test(trimmedPhone)) {
      return res.status(400).json({ message: "Invalid phone number format" });
    }
    updates.phone = trimmedPhone;
  }

  if (address !== undefined) {
    const trimmedAddress = typeof address === "string" ? address.trim() : "";
    if (trimmedAddress.length > 250) {
      return res
        .status(400)
        .json({ message: "Address cannot exceed 250 characters" });
    }
    updates.address = trimmedAddress;
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.user.id,
    { $set: updates },
    { new: true, runValidators: true }
  ).select("-password");

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user: updatedUser,
  });
};
