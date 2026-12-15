import { Router } from "express";
import { prisma } from "../../config/prisma";
import { StockController } from "./stock.controller";
import { StockRepository } from "./stock.repository";
import { StockService } from "./stock.service";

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
    this.router.get("/", this.controller.getAllStocks);
    this.router.post("/", this.controller.createStock);
  }
}
