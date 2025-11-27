import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { User } from "../models/User.js";
import { Like } from "../models/Like.js";
import { Match } from "../models/Match.js";

export const matchesRouter = express.Router();

matchesRouter.use(authMiddleware);

// Discover profiles based on gender preference and distance (simplified)
matchesRouter.get("/discover", async (req, res) => {
  try {
    const me = req.user;

    const likedOrPassedIds = await Like.find({ likedBy: me._id }).distinct(
      "likedUser",
    );

    const genderFilter =
      me.preferences?.preferredGender === "women"
        ? { gender: "woman" }
        : me.preferences?.preferredGender === "men"
        ? { gender: "man" }
        : {};

    const query = {
      _id: { $ne: me._id, $nin: likedOrPassedIds },
      ...genderFilter,
    };

    const candidates = await User.find(query)
      .select("name age bio location photos gender")
      .limit(20);

    res.json(candidates);
  } catch (err) {
    console.error("discover error", err);
    res.status(500).json({ message: "Failed to load candidates" });
  }
});

// Like a profile and create match if mutual
matchesRouter.post("/like", async (req, res) => {
  try {
    const me = req.user;
    const { userId } = req.body;

    if (!userId) return res.status(400).json({ message: "userId required" });

    await Like.create({ likedBy: me._id, likedUser: userId });

    const reciprocal = await Like.findOne({
      likedBy: userId,
      likedUser: me._id,
    });

    let match = null;
    if (reciprocal) {
      match = await Match.findOneAndUpdate(
        { users: { $all: [me._id, userId] } },
        { users: [me._id, userId] },
        { upsert: true, new: true },
      );
    }

    res.json({ match });
  } catch (err) {
    console.error("like error", err);
    res.status(500).json({ message: "Failed to like profile" });
  }
});

// Pass simply records a like with no mutual-check for now
matchesRouter.post("/pass", async (req, res) => {
  try {
    const me = req.user;
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ message: "userId required" });

    await Like.create({ likedBy: me._id, likedUser: userId });
    res.json({ ok: true });
  } catch (err) {
    console.error("pass error", err);
    res.status(500).json({ message: "Failed to pass profile" });
  }
});

matchesRouter.get("/", async (req, res) => {
  try {
    const me = req.user;
    const matches = await Match.find({ users: me._id }).populate(
      "users",
      "name age photos bio",
    );
    res.json(matches);
  } catch (err) {
    console.error("matches list error", err);
    res.status(500).json({ message: "Failed to load matches" });
  }
});


