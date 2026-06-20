import mongoose from "mongoose";

const dbUri = process.env.DB_URI;
export const connectDB = async () => {
  try {
    await mongoose.connect(dbUri).then(() => console.log("db connected"));
  } catch (error) {
    console.log("MongoDB connection failed", error);
  }
};
