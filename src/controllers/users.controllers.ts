import type { Request, Response } from "express";

// get all users
export function getAllUsers(req: Request, res: Response) {
  res.status(200).json({ message: "get me bro users" });
}

// get a single user
export function getSingleUser(req: Request, res: Response) {
  res.status(200).json({ message: "user what is going on men ???" });
}
