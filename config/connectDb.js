import mongoose from "mongoose";
import colors from "colors";
import dotenv from "dotenv";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully".bgGreen);
  } catch (error) {
    console.log(`❌ ${error}`.bgRed);
  }
};

export default connectDb;
