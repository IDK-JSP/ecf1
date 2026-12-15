import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  let status = err.status ?? 500;
  let messages: string[] = [err.message ?? "Erreur interne du serveur"];

  if (err instanceof ZodError) {
    status = 400;
    messages = err.issues.map((i) => i.message);
  }

  if (status === 500) {
    console.error(err);
    messages = ["Erreur interne du serveur"];
  }

  res.status(status).json(messages.map((message) => message));
}
