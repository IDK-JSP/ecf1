import type { PrismaClient } from "../../generated/prisma/client";
import type { UserType } from "../../types/auth.types";

export class AuthRepository {
    constructor(private readonly prisma: PrismaClient) {}

    public async findByNom(name: string): Promise<UserType | null> {
        return this.prisma.user_.findUnique({
            where: { name },
        });
    }
    public async create(data: { name: string; password: string; role: string }): Promise<UserType> {
        return this.prisma.user_.create({ data });
    }
}
