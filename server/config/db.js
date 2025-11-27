import mongoose from "mongoose";

export const connectDb = async () => {
  const mongoUri =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/cjs_minglears";

  try {
    await mongoose.connect(mongoUri);
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("Mongo connection error", err);
    throw err;
  }
};
