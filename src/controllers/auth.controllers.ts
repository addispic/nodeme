import type { Request, Response } from "express";
// register
export function register(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    res.status(201).json({ email, password });
  } catch (err) {
    res.status(400).json({ error: "register error" });
  }
}

// login
export function login(req: Request, res: Response) {
  res.status(200).json({ message: "login" });
}

// logout
export function logout(req: Request, res: Response) {
  //   return;
  res.status(201).json({ message: "logout" });
}
