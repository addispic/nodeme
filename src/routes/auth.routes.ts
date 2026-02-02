import { Router } from "express";

// controllers
// auth
import { register, login, logout } from "../controllers/auth.controllers.js";

// router
const router = Router();

// apis
router
  .post("/register", register)
  .post("/login", login)
  .post("/logout", logout);

// exports
export default router;
