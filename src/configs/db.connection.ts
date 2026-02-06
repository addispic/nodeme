import { config } from "dotenv";
config();
import mongoose from "mongoose";

// uri
const MONGODB_URI = process.env.MONGODB_URI as string;

// connector
export async function db_connector() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("db connected successfully");
  } catch (err) {
    console.log("db connection failed");
    process.exit(-1);
  }
}
