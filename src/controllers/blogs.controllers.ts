import type { Request, Response } from "express";

// schema
// blogs
import { Blogs } from "../schema/blog.schema.js";
// get all blogs
export async function getBlogs(req: Request, res: Response) {
  try {
    const blogs = await Blogs.find().sort({ createdAt: -1 });
    res.status(200).json({ blogs });
  } catch (err) {
    res.status(400).json({ error: "get blogs failed" });
  }
}

// get single blog
export function getBlog(req: Request, res: Response) {
  res.status(200).json({ message: "get blog" });
}

// add new blog
export function addBlog(req: Request, res: Response) {
  res.status(201).json({ message: "add blog" });
}

// update blog
export function updateBlog(req: Request, res: Response) {
  res.status(200).json({ message: "update blog" });
}

// delete blog
export function deleteBlog(req: Request, res: Response) {
  res.status(200).json({ message: "delete blog" });
}
