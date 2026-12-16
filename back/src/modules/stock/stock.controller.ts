import { StockService } from "./stock.service";
import type { Request, Response } from "express";
import {
  createStockSchema,
  stockIdSchema,
  updateQuantitySchema,
} from "../../schemas/stock.schema";

export class StockController {
  constructor(private readonly stockService: StockService) {}

  public getAllStocks = async (req: Request, res: Response) => {
    const stocks = await this.stockService.getAllStocks();

    res.status(200).json(stocks);
    return;
  };
  public createStock = async (req: Request, res: Response) => {
    createStockSchema.parse(req.body);

    const newStock = await this.stockService.createStock(req.body);
    console.log(newStock);

    return res.status(200).json(newStock);
  };
  public updateQuantity = async (req: Request, res: Response) => {
    const { id } = stockIdSchema.parse(req.params);
    const { quantity } = updateQuantitySchema.parse(req.body);

    const stock = await this.stockService.updateQuantity(id, quantity);

    return res.status(200).json(stock);
  };
  public deleteStock = async (req: Request, res: Response) => {
    const { id } = stockIdSchema.parse(req.params);
    const deletedStock = await this.stockService.deleteStock(id);
    return res.status(200).json(deletedStock);
  };
}
