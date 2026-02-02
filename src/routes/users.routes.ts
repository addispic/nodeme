import { Router } from "express";

// controllers
// users
import {
  getAllUsers,
  getSingleUser,
} from "../controllers/users.controllers.js";

// router
const router = Router();

// apis
// get all users
router.get("/", getAllUsers).get("/:_id", getSingleUser);

// exports
export default router;
