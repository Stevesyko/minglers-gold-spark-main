import express from "express";
import bcrypt from "bcryptjs";
import cookieParser from "cookie-parser";
import { User } from "../models/User.js";
import { signToken, authMiddleware } from "../middleware/auth.js";

export const authRouter = express.Router();

authRouter.use(cookieParser());

authRouter.post("/signup", async (req, res) => {
  try {
    const { name, email, password, gender, personalityAnswers, preferences } =
      req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      passwordHash,
      gender,
      personalityAnswers,
      preferences,
      photos: [],
    });

    const token = signToken(user);
    res
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({ user });
  } catch (err) {
    console.error("signup error", err);
    res.status(500).json({ message: "Signup failed" });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = signToken(user);
    res
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json({ user });
  } catch (err) {
    console.error("login error", err);
    res.status(500).json({ message: "Login failed" });
  }
});

authRouter.post("/logout", (req, res) => {
  res.clearCookie("token").json({ ok: true });
});

authRouter.get("/me", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});


