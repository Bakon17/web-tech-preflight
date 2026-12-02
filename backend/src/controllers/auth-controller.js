import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

function err(res, status, message) {
  return res.status(status).json({ error: { message } });
}

// POST /auth/register
export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};
    if (!name || !email || !password) return err(res, 400, "name, email and password are required");
    if (password.length < 6) return err(res, 400, "Password must be at least 6 characters");

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) return err(res, 409, "Email already registered");

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json(user);
  } catch (e) {
    if (e.code === 11000) return err(res, 409, "Email already registered");
    if (e.name === "ValidationError") return err(res, 400, e.message);
    next(e);
  }
}

// POST /auth/login
export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};
    if (!email || !password) return err(res, 400, "email and password are required");

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) return err(res, 401, "Invalid email or password");

    const token = jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    res.status(200).json({ token, user });
  } catch (e) {
    next(e);
  }
}

// GET /auth/me
export async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return err(res, 401, "User not found");
    res.json(user);
  } catch (e) {
    next(e);
  }
}