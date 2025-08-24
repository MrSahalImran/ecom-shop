import { asyncHandler } from "../utils/async-handler.js";
import { User } from "../models/user.models.js";

// @desc Auth user & get token
// @route POST /api/users/login
// @access Public

export const authUser = asyncHandler(async (req, res) => {
  res.send("auth user");
});

// @desc Register user & get token
// @route POST /api/users/
// @access Public

export const registerUser = asyncHandler(async (req, res) => {
  res.send("register user");
});

// @desc Logout user & clear cookie
// @route POST /api/users/logout
// @access Private

export const logoutUser = asyncHandler(async (req, res) => {
  res.send("logout user");
});

// @desc Get user profile
// @route GET /api/users/profile
// @access Private

export const getUserProfile = asyncHandler(async (req, res) => {
  res.send("Profile user");
});

// @desc Update user profile
// @route PUT /api/users/profile
// @access Private

export const updateUserProfile = asyncHandler(async (req, res) => {
  res.send("update Profile user");
});

// @desc Update users profile
// @route GET /api/users/
// @access Private/Admin

export const getUsers = asyncHandler(async (req, res) => {
  res.send("get users");
});

// @desc Update users profile
// @route GET /api/users/:id
// @access Private/Admin

export const getUserById = asyncHandler(async (req, res) => {
  res.send("get users by Id");
});

// @desc Delete user
// @route DELETE /api/users/:id
// @access Private/Admin

export const deleteUser = asyncHandler(async (req, res) => {
  res.send("Delete user");
});

// @desc Update user
// @route PUT /api/users/:id
// @access Private/Admin

export const updateUser = asyncHandler(async (req, res) => {
  res.send("update user");
});
