import { Router } from "express";
import { prisma } from "../../config/prisma";
import { StockController } from "./stock.controller";
import { StockRepository } from "./stock.repository";
import { StockService } from "./stock.service";
import { authMiddleware } from "../../middlewares/auth";

export class StockRoute {
  public readonly router: Router;
  private readonly controller: StockController;

  constructor() {
    this.router = Router();
    const repository = new StockRepository(prisma);
    const service = new StockService(repository);
    this.controller = new StockController(service);
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.get("/", authMiddleware, this.controller.getAllStocks);
    this.router.post("/", authMiddleware, this.controller.createStock);
    this.router.patch("/:id", authMiddleware, this.controller.updateQuantity);
    this.router.delete("/:id", authMiddleware, this.controller.deleteStock);
  }
}
