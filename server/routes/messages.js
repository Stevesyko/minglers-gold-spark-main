import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { Message } from "../models/Message.js";
import { Match } from "../models/Match.js";

export const messagesRouter = express.Router();

messagesRouter.use(authMiddleware);

messagesRouter.get("/:matchId/messages", async (req, res) => {
  try {
    const { matchId } = req.params;
    const messages = await Message.find({ matchId })
      .sort({ createdAt: 1 })
      .lean();
    res.json(messages);
  } catch (err) {
    console.error("messages list error", err);
    res.status(500).json({ message: "Failed to load messages" });
  }
});

messagesRouter.post("/:matchId/messages", async (req, res) => {
  try {
    const { matchId } = req.params;
    const { content } = req.body;
    const me = req.user;

    const match = await Match.findById(matchId);
    if (!match || !match.users.includes(me._id)) {
      return res.status(403).json({ message: "Not part of this match" });
    }

    const otherId = match.users.find(
      (id) => id.toString() !== me._id.toString(),
    );

    const message = await Message.create({
      matchId,
      senderId: me._id,
      receiverId: otherId,
      content,
    });

    match.lastMessageAt = new Date();
    await match.save();

    res.json(message);
  } catch (err) {
    console.error("messages send error", err);
    res.status(500).json({ message: "Failed to send message" });
  }
});


