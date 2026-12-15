import { Router } from "express";
import { ReservationController } from "./reservation.controller";
import { AuthRepository } from "../auth/auth.repository";
import { prisma } from "../../config/prisma";
import { JwtService } from "../auth/jwt.service";
import { AuthService } from "../auth/auth.service";
import { AuthController } from "../auth/auth.controller";
import { ReservationRepository } from "./reservation.repository";
import { ReservationService } from "./reservation.service";

export class ReservationRoute {
  public readonly router: Router;
  private readonly controller: ReservationController;

  constructor() {
    this.router = Router();
    const repository = new ReservationRepository(prisma);
    const service = new ReservationService(repository);
    this.controller = new ReservationController(service);
    this.initializeRoutes();
  }
  private initializeRoutes(): void {
    this.router.get("/", this.controller.getAll);

    this.router.post("/", this.controller.create);
    this.router.get("/available", this.controller.getAvailable);
  }
}
