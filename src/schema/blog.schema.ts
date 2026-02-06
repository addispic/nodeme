import type { Document } from "mongoose";
import { Schema, model } from "mongoose";

// blog interface
export interface IBlog extends Document {
  title: string;
  body: string;
  updateAt: Date;
  createdAt: Date;
}

// schema
const blogSchema = new Schema<IBlog>(
  {
    title: {
      type: String,
      trim: true,
      required: true,
    },
    body: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// exports
export const Blogs = model<IBlog>("Blog", blogSchema);
