import express, { type Application } from "express";
// routes
// users
import users from "../routes/users.routes.js";
// app
const app: Application = express();

// settings
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// api
app.use("/users", users);

// exports
export { app };
