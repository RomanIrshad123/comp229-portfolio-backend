const createError = require("http-errors");
const User = require("../models/user");
const { toClient } = require("./helpers");

// POST /api/users
const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    return res.status(201).json({
      success: true,
      message: "User added successfully.",
      data: toClient(user),
    });
  } catch (err) {
    return next(err);
  }
};

// GET /api/users
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.json({
      success: true,
      message: "Users list retrieved successfully.",
      data: users.map(toClient),
    });
  } catch (err) {
    return next(err);
  }
};

// GET /api/users/:id
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return next(createError(404, "User not found"));

    return res.json({
      success: true,
      message: "User retrieved successfully.",
      data: toClient(user),
    });
  } catch (err) {
    return next(err);
  }
};

// PUT /api/users/:id
const updateUser = async (req, res, next) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return next(createError(404, "User not found"));

    return res.json({
      success: true,
      message: "User updated successfully.",
    });
  } catch (err) {
    return next(err);
  }
};

// DELETE /api/users/:id
const deleteUser = async (req, res, next) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return next(createError(404, "User not found"));

    return res.json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};