import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    users: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ],
    lastMessageAt: Date,
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export const Match = mongoose.model("Match", matchSchema);


