// src/middlewares/auth.ts
import type { Request, Response, NextFunction } from "express";
import { JwtService } from "../modules/auth/jwt.service";

const jwtService = new JwtService();

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    throw Object.assign(new Error("Token manquant"), { status: 401 });
  }

  try {
    res.locals.user = jwtService.verify(header.slice(7));
  } catch {
    throw Object.assign(new Error("Token invalide ou expiré"), { status: 401 });
  }

  next();
}
