import express, { type Application } from "express";
// routes
// auth
import auth from "../routes/auth.routes.js";
// users
import users from "../routes/users.routes.js";
// blogs
import blogs from "../routes/blogs.routes.js";
// app
const app: Application = express();

// settings
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// api
app.use("/api/auth", auth);
app.use("/api/users", users);
app.use("/api/blogs", blogs);

// exports
export { app };
