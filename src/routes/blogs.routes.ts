import { Router } from "express";

// controllers
// blogs
import {
  getBlogs,
  getBlog,
  addBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blogs.controllers.js";

// router
const router = Router();

// routes
router
  .get("/", getBlogs)
  .get("/single/:_id", getBlog)
  .post("/new", addBlog)
  .put("/update/:_id", updateBlog)
  .delete("/delete/:_id", deleteBlog);
// exports
export default router;
