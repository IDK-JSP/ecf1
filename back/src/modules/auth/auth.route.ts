import { Router } from "express";
import { prisma } from "../../config/prisma";
import { AuthController } from "./auth.controller";
import { AuthRepository } from "./auth.repository";
import { AuthService } from "./auth.service";
import { JwtService } from "./jwt.service";

export class AuthRoutes {
  public readonly router: Router;
  private readonly controller: AuthController;

  constructor() {
    this.router = Router();
    const repository = new AuthRepository(prisma);
    const jwtService = new JwtService();
    const service = new AuthService(repository, jwtService);
    this.controller = new AuthController(service);
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.post("/login", this.controller.login);
    this.router.post("/register", this.controller.register);
  }
}
