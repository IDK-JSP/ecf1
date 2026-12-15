import type { PrismaClient } from "../../generated/prisma/client";
import { StockType } from "../../types/stock.type";

export class StockRepository {
  constructor(private readonly prisma: PrismaClient) {}

  public async findAll(): Promise<StockType[] | null> {
    return this.prisma.stock.findMany();
  }
  public async create(data: {
    name: string;
    quantity: number;
  }): Promise<StockType> {
    const newStock = await this.prisma.stock.create({ data });

    return newStock;
  }
}
