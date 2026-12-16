import { StockRepository } from "./stock.repository";
import { StockType } from "../../types/stock.type";

export class StockService {
  constructor(private readonly stockRepository: StockRepository) {}

  public async getAllStocks(): Promise<StockType[]> {
    const stocks = await this.stockRepository.findAll();

    if (!stocks) {
      return [];
    }
    return stocks;
  }
  public async createStock(stock: StockType): Promise<StockType> {
    const newStock = await this.stockRepository.create(stock);

    return newStock;
  }
  public async updateQuantity(
    id: number,
    quantity: number,
  ): Promise<StockType> {
    return this.stockRepository.updateQuantity(id, quantity);
  }
  public async deleteStock(id: number): Promise<StockType> {
    return this.stockRepository.delete(id);
  }
}
