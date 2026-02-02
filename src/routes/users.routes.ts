import { Router, type Request, type Response } from "express";

// router
const router = Router();

// apis
// get all users
router.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "get all users" });
});

// get single user
router.get("/:_id", (req: Request, res: Response) => {
  res.status(200).json({ message: "get a single user" });
});

// register
router.post("/register", (req: Request, res: Response) => {
  res.status(201).json({ message: "a new user signup" });
});

// login
router.post("/login", (req: Request, res: Response) => {
  res.status(201).json({ message: "a user login" });
});

// logout
router.get("/logout", (req: Request, res: Response) => {
  res.status(200).json({ message: "a user logout" });
});

// exports
export default router;
