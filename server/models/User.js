import mongoose from "mongoose";

const locationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point",
    },
    coordinates: {
      type: [Number], // [lng, lat]
      index: "2dsphere",
    },
    city: String,
    country: String,
  },
  { _id: false },
);

const preferenceSchema = new mongoose.Schema(
  {
    preferredGender: {
      type: String,
      enum: ["women", "men", "all", "concierge"],
      default: "all",
    },
    ageRangeMin: { type: Number, default: 21 },
    ageRangeMax: { type: Number, default: 65 },
    distanceMiles: { type: Number, default: 50 },
    relationshipType: String,
    filtersExtra: { type: Map, of: mongoose.Schema.Types.Mixed },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    gender: {
      type: String,
      enum: ["woman", "man", "non-binary", "prefer_not_to_say"],
      default: "prefer_not_to_say",
    },
    age: Number,
    location: locationSchema,
    photos: [{ type: String }],
    bio: String,
    hobbies: [String],
    intentions: String,
    preferences: preferenceSchema,
    personalityAnswers: { type: Map, of: String },
    premiumTier: {
      type: String,
      enum: ["bronze", "silver", "gold", "none"],
      default: "none",
    },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);


